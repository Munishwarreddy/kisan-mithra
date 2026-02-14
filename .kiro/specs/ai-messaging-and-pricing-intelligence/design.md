# Design Document: AI Messaging and Pricing Intelligence

## Overview

This design document outlines the architecture and implementation approach for adding AI-powered features to an existing farmer-consumer e-commerce platform. The system enhances the messaging experience with smart reply suggestions, automatic language translation, sentiment detection, and deal summarization. Additionally, it provides farmers with AI-driven price predictions to optimize their product listings.

The design integrates seamlessly with the existing Socket.IO-based messaging system, MongoDB database, and React/Redux frontend while maintaining backward compatibility and system reliability.

### Key Features

1. **Smart Reply Suggestions**: Context-aware reply recommendations for farmers
2. **Auto Language Translation**: Seamless translation between Telugu, Hindi, and English
3. **Sentiment Detection**: Real-time emotional tone analysis of buyer messages
4. **Deal Summary Generation**: Automatic extraction and structuring of transaction terms
5. **AI Price Prediction**: Market-based price recommendations and trend forecasts

### Design Principles

- **Non-blocking Integration**: AI features enhance but never block core messaging functionality
- **Graceful Degradation**: System continues operating if AI services fail
- **Privacy-First**: Minimal data retention, encryption in transit, anonymized training data
- **Performance**: Sub-second response times for real-time features
- **Extensibility**: Modular architecture allows adding new AI features easily

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Frontend (React/Redux)"
        UI[Message UI]
        PriceUI[Product Listing UI]
    end
    
    subgraph "Backend (Node.js/Express)"
        SocketIO[Socket.IO Server]
        MessageAPI[Message Controller]
        ProductAPI[Product Controller]
        AIRouter[AI Services Router]
    end
    
    subgraph "AI Services Layer"
        SmartReply[Smart Reply Engine]
        Translation[Translation Service]
        Sentiment[Sentiment Analyzer]
        DealSummary[Deal Summarizer]
        PricePredict[Price Predictor]
    end
    
    subgraph "External AI APIs"
        OpenAI[OpenAI API]
        GoogleTranslate[Google Translate API]
    end
    
    subgraph "Data Layer"
        MongoDB[(MongoDB)]
        Cache[(Redis Cache)]
    end
    
    UI --> SocketIO
    UI --> MessageAPI
    PriceUI --> ProductAPI
    
    SocketIO --> AIRouter
    MessageAPI --> AIRouter
    ProductAPI --> AIRouter
    
    AIRouter --> SmartReply
    AIRouter --> Translation
    AIRouter --> Sentiment
    AIRouter --> DealSummary
    AIRouter --> PricePredict
    
    SmartReply --> OpenAI
    Translation --> GoogleTranslate
    Sentiment --> OpenAI
    DealSummary --> OpenAI
    PricePredict --> MongoDB
    
    AIRouter --> MongoDB
    AIRouter --> Cache
```

### Component Interaction Flow

**Messaging Flow with AI Features:**
1. Buyer sends message via Socket.IO
2. Message stored in MongoDB
3. AI services triggered asynchronously:
   - Translation Service translates message
   - Sentiment Analyzer classifies tone
   - Smart Reply Engine generates suggestions
4. Results cached and emitted to relevant users
5. Deal Summarizer monitors conversation for transaction terms

**Price Prediction Flow:**
1. Farmer navigates to product listing page
2. Frontend requests price prediction for product/region
3. Price Predictor queries historical data from MongoDB
4. AI analyzes trends and generates recommendations
5. Results cached for 24 hours
6. Frontend displays predictions alongside listing form

## Components and Interfaces

### 1. AI Services Router

Central routing layer that manages all AI service requests and handles failures gracefully.

**Responsibilities:**
- Route requests to appropriate AI services
- Implement circuit breaker pattern for external API calls
- Cache AI responses to reduce API costs
- Log all requests and responses for monitoring
- Handle rate limiting and quota management

**Interface:**

```typescript
interface AIServicesRouter {
  // Smart Reply
  generateSmartReplies(messageContent: string, conversationContext: Message[], productInfo?: Product): Promise<SmartReply[]>
  
  // Translation
  translateMessage(content: string, targetLanguage: Language): Promise<TranslatedMessage>
  detectLanguage(content: string): Promise<Language>
  
  // Sentiment Analysis
  analyzeSentiment(content: string): Promise<SentimentResult>
  
  // Deal Summary
  generateDealSummary(conversationId: string, messages: Message[]): Promise<DealSummary>
  
  // Price Prediction
  predictPrice(productName: string, category: string, region: string): Promise<PricePrediction>
}

interface SmartReply {
  id: string
  text: string
  confidence: number
  category: 'pricing' | 'quantity' | 'delivery' | 'general'
}

interface TranslatedMessage {
  originalText: string
  translatedText: string
  sourceLanguage: Language
  targetLanguage: Language
  confidence: number
}

interface SentimentResult {
  label: 'positive' | 'neutral' | 'urgent' | 'angry'
  confidence: number
  emoji: string
}

interface DealSummary {
  product: string
  quantity: string
  agreedPrice: string
  deliveryDate: string
  confidence: number
  extractedAt: Date
}

interface PricePrediction {
  productName: string
  region: string
  marketAverage: number
  predictedTrend: {
    direction: 'up' | 'down' | 'stable'
    percentage: number
    nextWeekPrice: number
  }
  demandLevel: 'low' | 'medium' | 'high'
  recommendedPrice: {
    min: number
    max: number
  }
  confidence: number
  dataPoints: number
  lastUpdated: Date
}

type Language = 'en' | 'te' | 'hi'
```

### 2. Smart Reply Engine

Generates contextual reply suggestions for farmers based on buyer messages.

**Implementation Approach:**
- Use OpenAI GPT-3.5/4 API for natural language understanding
- Provide conversation context and product information as prompt
- Generate 3-5 reply options categorized by intent
- Cache common patterns to reduce API calls

**Prompt Engineering Strategy:**

```typescript
function buildSmartReplyPrompt(
  buyerMessage: string,
  conversationHistory: Message[],
  productInfo?: Product
): string {
  const context = conversationHistory
    .slice(-5) // Last 5 messages for context
    .map(m => `${m.sender.role}: ${m.content}`)
    .join('\n')
  
  const productContext = productInfo 
    ? `Product: ${productInfo.name}, Price: ₹${productInfo.price}/${productInfo.unit}, Available: ${productInfo.quantityAvailable}${productInfo.unit}`
    : ''
  
  return `You are helping a farmer respond to a buyer's message in an agricultural e-commerce platform.

Context:
${context}

${productContext}

Buyer's latest message: "${buyerMessage}"

Generate 3 helpful, professional reply suggestions for the farmer. Each reply should be:
- Concise (1-2 sentences)
- Professional but friendly
- Specific to the context
- Include pricing/quantity details when relevant

Format as JSON array:
[
  {"text": "reply 1", "category": "pricing|quantity|delivery|general"},
  {"text": "reply 2", "category": "..."},
  {"text": "reply 3", "category": "..."}
]`
}
```

**Caching Strategy:**
- Cache replies for common buyer message patterns
- Use Redis with 1-hour TTL for frequently asked questions
- Cache key: hash of (buyer message + product category)

### 3. Translation Service

Handles automatic language detection and translation between Telugu, Hindi, and English.

**Implementation Approach:**
- Use Google Cloud Translation API for high accuracy
- Detect source language automatically
- Translate bidirectionally: Telugu ↔ English, Hindi ↔ English
- Cache translations to reduce API costs

**Interface:**

```typescript
class TranslationService {
  async translateMessage(
    content: string,
    targetLanguage: Language
  ): Promise<TranslatedMessage> {
    // 1. Check cache first
    const cacheKey = `translation:${hash(content)}:${targetLanguage}`
    const cached = await redis.get(cacheKey)
    if (cached) return JSON.parse(cached)
    
    // 2. Detect source language
    const sourceLanguage = await this.detectLanguage(content)
    
    // 3. Skip translation if source === target
    if (sourceLanguage === targetLanguage) {
      return {
        originalText: content,
        translatedText: content,
        sourceLanguage,
        targetLanguage,
        confidence: 1.0
      }
    }
    
    // 4. Call Google Translate API
    const result = await googleTranslate.translate(content, {
      from: sourceLanguage,
      to: targetLanguage
    })
    
    // 5. Cache result for 24 hours
    await redis.setex(cacheKey, 86400, JSON.stringify(result))
    
    return result
  }
  
  async detectLanguage(content: string): Promise<Language> {
    const detection = await googleTranslate.detect(content)
    return this.mapToSupportedLanguage(detection.language)
  }
  
  private mapToSupportedLanguage(detectedLang: string): Language {
    const mapping = {
      'en': 'en',
      'te': 'te',
      'hi': 'hi',
      'ta': 'en', // Tamil -> English fallback
      'kn': 'en', // Kannada -> English fallback
    }
    return mapping[detectedLang] || 'en'
  }
}
```

**Error Handling:**
- If translation fails, display original message with notification
- If confidence < 80%, show both original and translated text
- Implement retry logic with exponential backoff

### 4. Sentiment Analyzer

Classifies the emotional tone of buyer messages to help farmers respond appropriately.

**Implementation Approach:**
- Use OpenAI API for sentiment classification
- Classify into 4 categories: Positive, Neutral, Urgent, Angry
- Return confidence score and emoji representation
- Process asynchronously to avoid blocking message delivery

**Classification Logic:**

```typescript
class SentimentAnalyzer {
  async analyzeSentiment(content: string): Promise<SentimentResult> {
    // 1. Check cache
    const cacheKey = `sentiment:${hash(content)}`
    const cached = await redis.get(cacheKey)
    if (cached) return JSON.parse(cached)
    
    // 2. Build prompt for OpenAI
    const prompt = `Analyze the sentiment of this message from a buyer to a farmer in an e-commerce context.

Message: "${content}"

Classify as one of: positive, neutral, urgent, angry

Consider:
- Positive: Happy, satisfied, friendly tone
- Neutral: Informational, straightforward questions
- Urgent: Time-sensitive, needs quick response
- Angry: Frustrated, disappointed, demanding

Respond with JSON: {"label": "...", "confidence": 0.0-1.0, "reasoning": "..."}`
    
    // 3. Call OpenAI API
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3, // Lower temperature for consistent classification
      max_tokens: 100
    })
    
    const result = JSON.parse(response.choices[0].message.content)
    
    // 4. Map to emoji
    const emojiMap = {
      'positive': '😊',
      'neutral': '😐',
      'urgent': '⚠️',
      'angry': '🔴'
    }
    
    const sentimentResult: SentimentResult = {
      label: result.label,
      confidence: result.confidence,
      emoji: emojiMap[result.label]
    }
    
    // 5. Default to neutral if confidence < 70%
    if (sentimentResult.confidence < 0.7) {
      sentimentResult.label = 'neutral'
      sentimentResult.emoji = '😐'
    }
    
    // 6. Cache for 1 hour
    await redis.setex(cacheKey, 3600, JSON.stringify(sentimentResult))
    
    return sentimentResult
  }
}
```

**Performance Optimization:**
- Process sentiment analysis asynchronously after message delivery
- Batch multiple messages for analysis when possible
- Use lightweight keyword-based classification as fallback

### 5. Deal Summarizer

Extracts and structures transaction terms from chat conversations.

**Implementation Approach:**
- Monitor conversations for transaction-related keywords
- Use OpenAI API for entity extraction
- Generate structured summary when all key details are present
- Allow manual trigger by users

**Entity Extraction Logic:**

```typescript
class DealSummarizer {
  async generateDealSummary(
    conversationId: string,
    messages: Message[]
  ): Promise<DealSummary | null> {
    // 1. Check if conversation contains deal-related content
    const hasDealContent = this.containsDealKeywords(messages)
    if (!hasDealContent) return null
    
    // 2. Build conversation context
    const conversationText = messages
      .map(m => `${m.sender.role}: ${m.content}`)
      .join('\n')
    
    // 3. Build extraction prompt
    const prompt = `Extract transaction details from this conversation between a farmer and buyer.

Conversation:
${conversationText}

Extract the following if mentioned:
- Product name
- Quantity (with units)
- Agreed price (per unit)
- Delivery date

If multiple values are mentioned for the same field, use the most recent one.

Respond with JSON:
{
  "product": "...",
  "quantity": "...",
  "agreedPrice": "...",
  "deliveryDate": "...",
  "confidence": 0.0-1.0
}

If any field is not clearly mentioned, use null for that field.`
    
    // 4. Call OpenAI API
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.2,
      max_tokens: 200
    })
    
    const extracted = JSON.parse(response.choices[0].message.content)
    
    // 5. Only return summary if confidence is high and key fields present
    if (extracted.confidence > 0.7 && extracted.product && extracted.quantity) {
      return {
        ...extracted,
        extractedAt: new Date()
      }
    }
    
    return null
  }
  
  private containsDealKeywords(messages: Message[]): boolean {
    const keywords = [
      'price', 'quantity', 'kg', 'ton', 'delivery', 'date',
      'discount', 'bulk', 'order', 'buy', 'purchase'
    ]
    
    const allText = messages.map(m => m.content.toLowerCase()).join(' ')
    return keywords.some(keyword => allText.includes(keyword))
  }
}
```

**Storage:**
- Store deal summaries in MongoDB as subdocuments of conversations
- Allow users to edit/confirm summaries
- Link summaries to orders when deals are finalized

### 6. Price Predictor

Analyzes market data to provide price recommendations and trend forecasts.

**Implementation Approach:**
- Query historical product listings, orders, and messages from MongoDB
- Calculate market averages by product, category, and region
- Analyze demand patterns based on buyer activity
- Use time-series analysis for trend prediction
- Cache predictions for 24 hours

**Data Analysis Logic:**

```typescript
class PricePredictor {
  async predictPrice(
    productName: string,
    category: string,
    region: string
  ): Promise<PricePrediction> {
    // 1. Check cache (24-hour TTL)
    const cacheKey = `price:${productName}:${category}:${region}`
    const cached = await redis.get(cacheKey)
    if (cached) return JSON.parse(cached)
    
    // 2. Query historical data (last 90 days)
    const historicalData = await this.getHistoricalData(
      productName,
      category,
      region,
      90
    )
    
    if (historicalData.length < 5) {
      // Insufficient data - use broader averages
      return this.getFallbackPrediction(productName, category)
    }
    
    // 3. Calculate market average
    const marketAverage = this.calculateAverage(
      historicalData.map(d => d.price)
    )
    
    // 4. Analyze trend (last 30 days vs previous 30 days)
    const recentPrices = historicalData.slice(0, 30)
    const olderPrices = historicalData.slice(30, 60)
    
    const recentAvg = this.calculateAverage(recentPrices.map(d => d.price))
    const olderAvg = this.calculateAverage(olderPrices.map(d => d.price))
    
    const trendPercentage = ((recentAvg - olderAvg) / olderAvg) * 100
    const trendDirection = trendPercentage > 2 ? 'up' 
                         : trendPercentage < -2 ? 'down' 
                         : 'stable'
    
    // 5. Predict next week price (simple linear extrapolation)
    const nextWeekPrice = recentAvg * (1 + (trendPercentage / 100))
    
    // 6. Calculate demand level
    const demandLevel = await this.calculateDemandLevel(
      productName,
      category,
      region
    )
    
    // 7. Generate recommended price range
    const recommendedPrice = this.calculateRecommendedPrice(
      marketAverage,
      demandLevel,
      trendDirection
    )
    
    // 8. Build prediction result
    const prediction: PricePrediction = {
      productName,
      region,
      marketAverage,
      predictedTrend: {
        direction: trendDirection,
        percentage: Math.abs(trendPercentage),
        nextWeekPrice: Math.round(nextWeekPrice)
      },
      demandLevel,
      recommendedPrice,
      confidence: this.calculateConfidence(historicalData.length),
      dataPoints: historicalData.length,
      lastUpdated: new Date()
    }
    
    // 9. Cache for 24 hours
    await redis.setex(cacheKey, 86400, JSON.stringify(prediction))
    
    return prediction
  }
  
  private async getHistoricalData(
    productName: string,
    category: string,
    region: string,
    days: number
  ): Promise<Array<{price: number, date: Date}>> {
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - days)
    
    // Query products with similar name in category
    const products = await Product.find({
      name: { $regex: productName, $options: 'i' },
      category,
      createdAt: { $gte: cutoffDate }
    }).populate('farmer', 'location')
    
    // Filter by region if farmer location matches
    const filtered = products.filter(p => 
      !region || p.farmer.location?.includes(region)
    )
    
    return filtered.map(p => ({
      price: p.price,
      date: p.createdAt
    })).sort((a, b) => b.date - a.date)
  }
  
  private async calculateDemandLevel(
    productName: string,
    category: string,
    region: string
  ): Promise<'low' | 'medium' | 'high'> {
    // Count recent orders and messages mentioning this product
    const last7Days = new Date()
    last7Days.setDate(last7Days.getDate() - 7)
    
    const orderCount = await Order.countDocuments({
      'items.product.name': { $regex: productName, $options: 'i' },
      createdAt: { $gte: last7Days }
    })
    
    const messageCount = await Message.countDocuments({
      content: { $regex: productName, $options: 'i' },
      createdAt: { $gte: last7Days }
    })
    
    const totalActivity = orderCount + (messageCount * 0.5)
    
    if (totalActivity > 20) return 'high'
    if (totalActivity > 10) return 'medium'
    return 'low'
  }
  
  private calculateRecommendedPrice(
    marketAverage: number,
    demandLevel: string,
    trendDirection: string
  ): {min: number, max: number} {
    let multiplier = 1.0
    
    // Adjust based on demand
    if (demandLevel === 'high') multiplier += 0.05
    if (demandLevel === 'low') multiplier -= 0.05
    
    // Adjust based on trend
    if (trendDirection === 'up') multiplier += 0.03
    if (trendDirection === 'down') multiplier -= 0.03
    
    const recommended = marketAverage * multiplier
    
    return {
      min: Math.round(recommended * 0.95),
      max: Math.round(recommended * 1.05)
    }
  }
  
  private calculateAverage(numbers: number[]): number {
    return numbers.reduce((a, b) => a + b, 0) / numbers.length
  }
  
  private calculateConfidence(dataPoints: number): number {
    // More data points = higher confidence
    if (dataPoints >= 50) return 0.95
    if (dataPoints >= 30) return 0.85
    if (dataPoints >= 15) return 0.75
    if (dataPoints >= 5) return 0.65
    return 0.50
  }
  
  private async getFallbackPrediction(
    productName: string,
    category: string
  ): Promise<PricePrediction> {
    // Use category-wide averages when specific product data is insufficient
    const categoryProducts = await Product.find({ category })
      .limit(100)
      .sort('-createdAt')
    
    const avgPrice = this.calculateAverage(
      categoryProducts.map(p => p.price)
    )
    
    return {
      productName,
      region: 'All Regions',
      marketAverage: avgPrice,
      predictedTrend: {
        direction: 'stable',
        percentage: 0,
        nextWeekPrice: avgPrice
      },
      demandLevel: 'medium',
      recommendedPrice: {
        min: Math.round(avgPrice * 0.9),
        max: Math.round(avgPrice * 1.1)
      },
      confidence: 0.5,
      dataPoints: categoryProducts.length,
      lastUpdated: new Date()
    }
  }
}
```

**Seasonal Adjustments:**
- Track seasonal patterns by analyzing historical data by month
- Apply seasonal multipliers to predictions
- Store seasonal coefficients in database for each product category

## Data Models

### Extended Message Model

Add AI-related fields to existing MessageModel:

```typescript
// Extend existing MessageModel
const MessageSchema = new mongoose.Schema({
  // ... existing fields ...
  
  // AI-related fields
  originalLanguage: {
    type: String,
    enum: ['en', 'te', 'hi'],
    default: 'en'
  },
  translations: {
    en: String,
    te: String,
    hi: String
  },
  sentiment: {
    label: {
      type: String,
      enum: ['positive', 'neutral', 'urgent', 'angry']
    },
    confidence: Number,
    emoji: String,
    analyzedAt: Date
  },
  smartReplies: [{
    text: String,
    category: String,
    confidence: Number,
    generatedAt: Date
  }]
}, { timestamps: true })
```

### Deal Summary Model

New model to store extracted deal summaries:

```typescript
const DealSummarySchema = new mongoose.Schema({
  conversationId: {
    type: String,
    required: true,
    index: true
  },
  participants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  product: {
    name: String,
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    }
  },
  quantity: String,
  agreedPrice: String,
  deliveryDate: String,
  confidence: Number,
  status: {
    type: String,
    enum: ['draft', 'confirmed', 'converted_to_order'],
    default: 'draft'
  },
  linkedOrderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },
  extractedAt: Date,
  confirmedAt: Date
}, { timestamps: true })
```

### Price Prediction Cache Model

Store price predictions for analytics and caching:

```typescript
const PricePredictionSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true,
    index: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    index: true
  },
  region: {
    type: String,
    index: true
  },
  marketAverage: Number,
  predictedTrend: {
    direction: {
      type: String,
      enum: ['up', 'down', 'stable']
    },
    percentage: Number,
    nextWeekPrice: Number
  },
  demandLevel: {
    type: String,
    enum: ['low', 'medium', 'high']
  },
  recommendedPrice: {
    min: Number,
    max: Number
  },
  confidence: Number,
  dataPoints: Number,
  validUntil: {
    type: Date,
    index: true
  }
}, { timestamps: true })

// TTL index to auto-delete expired predictions
PricePredictionSchema.index({ validUntil: 1 }, { expireAfterSeconds: 0 })
```

### User Preferences Extension

Add language preference to User model:

```typescript
// Add to existing UserModel
{
  preferences: {
    language: {
      type: String,
      enum: ['en', 'te', 'hi'],
      default: 'en'
    },
    enableSmartReplies: {
      type: Boolean,
      default: true
    },
    enableSentimentAnalysis: {
      type: Boolean,
      default: true
    }
  }
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Smart Reply Engine Properties

**Property 1: Smart reply generation completeness and performance**
*For any* buyer message and conversation context, when the Smart_Reply_Engine generates suggestions, it should return at least three contextually relevant replies within 2 seconds.
**Validates: Requirements 1.1**

**Property 2: Pricing-related reply inclusion**
*For any* buyer message containing pricing or discount keywords, the Smart_Reply_Engine should include at least one reply suggestion with category 'pricing' that addresses price negotiation.
**Validates: Requirements 1.2**

**Property 3: Quantity-related reply inclusion**
*For any* buyer message containing quantity or bulk keywords, the Smart_Reply_Engine should include at least one reply suggestion that addresses bulk orders or quantity discussions.
**Validates: Requirements 1.3**

**Property 4: Smart reply message delivery**
*For any* generated smart reply, when a farmer selects it, the Messaging_System should successfully send that reply as a message to the buyer.
**Validates: Requirements 1.4**

**Property 5: Context-aware reply generation**
*For any* buyer message, when generating smart replies with different conversation histories, the suggestions should differ based on the conversation context provided.
**Validates: Requirements 1.5**

**Property 6: Product information incorporation**
*For any* product listing with pricing information and relevant buyer message, the Smart_Reply_Engine should incorporate the product's price and unit information into at least one reply suggestion.
**Validates: Requirements 1.6**

### Translation Service Properties

**Property 7: Language detection accuracy**
*For any* message in a supported language (Telugu, Hindi, English), the Translation_Service should detect the source language with at least 95% accuracy across a representative sample.
**Validates: Requirements 2.1**

**Property 8: Translation performance**
*For any* message and target language, the Translation_Service should complete the translation within 1 second.
**Validates: Requirements 2.2**

**Property 9: Format preservation during translation**
*For any* message with formatting (newlines, punctuation, spacing), when translated, the output should preserve the original formatting structure.
**Validates: Requirements 2.3**

**Property 10: Retroactive translation on preference change**
*For any* conversation with existing messages, when a user changes their preferred language, all messages in that conversation should be displayed in the newly selected language.
**Validates: Requirements 2.4**

**Property 11: Bidirectional translation round-trip**
*For any* text in a supported language, translating it to another supported language and back should preserve the core meaning (semantic equivalence within acceptable tolerance).
**Validates: Requirements 2.5**

**Property 12: Translation failure fallback**
*For any* message where translation fails or confidence is below 80%, the Messaging_System should display the original message with a notification indicating translation was unavailable.
**Validates: Requirements 2.6**

### Sentiment Analysis Properties

**Property 13: Sentiment classification performance**
*For any* buyer message, the Sentiment_Analyzer should classify the sentiment as one of (Positive, Neutral, Urgent, Angry) within 500 milliseconds.
**Validates: Requirements 3.1**

**Property 14: Sentiment visual indicator display**
*For any* message with detected sentiment, the Messaging_System should display the corresponding emoji or icon (😊 for positive, 😐 for neutral, ⚠️ for urgent, 🔴 for angry).
**Validates: Requirements 3.2**

**Property 15: Low confidence sentiment fallback**
*For any* message where sentiment confidence is below 70%, the Sentiment_Analyzer should default to Neutral classification.
**Validates: Requirements 3.6**

### Deal Summarizer Properties

**Property 16: Complete deal summary generation**
*For any* conversation containing mentions of product, quantity, price, and delivery details, the Deal_Summarizer should automatically generate a structured summary that includes all four elements (product name, quantity with units, agreed price per unit, delivery date).
**Validates: Requirements 4.1, 4.2**

**Property 17: Deal summary visibility**
*For any* generated deal summary, the Messaging_System should display it prominently in the chat interface to both the farmer and buyer participants.
**Validates: Requirements 4.3**

**Property 18: Most recent value precedence**
*For any* conversation where transaction details are mentioned multiple times with different values, the Deal_Summarizer should use the most recently mentioned values in the generated summary.
**Validates: Requirements 4.4**

**Property 19: Manual summary generation performance**
*For any* conversation, when a user manually requests a deal summary, the Deal_Summarizer should generate and return the summary within 3 seconds.
**Validates: Requirements 4.5**

**Property 20: Summary formatting structure**
*For any* generated deal summary, the output should contain clear labels for each field (product, quantity, price, delivery date) and be formatted as structured data.
**Validates: Requirements 4.6**

### Price Prediction Properties

**Property 21: Market average display**
*For any* product listing being created or edited, the Price_Predictor should display the current market average price for that product in the farmer's region.
**Validates: Requirements 5.1**

**Property 22: Price prediction metadata completeness**
*For any* price prediction, the display should include a 7-day trend forecast with directional indicator (up, down, stable), data source timestamp, and confidence level.
**Validates: Requirements 5.2, 5.8**

**Property 23: Demand level calculation**
*For any* product and region, the Price_Predictor should calculate and display a demand level indicator (Low, Medium, High) based on recent buyer activity (orders and messages).
**Validates: Requirements 5.3**

**Property 24: Price range recommendation**
*For any* product with sufficient market data, the Price_Predictor should suggest a selling price range with both minimum and maximum values.
**Validates: Requirements 5.4**

**Property 25: Insufficient data fallback**
*For any* product-region combination with fewer than 5 historical data points, the Price_Predictor should display a notification indicating limited data availability and provide broader regional or category averages.
**Validates: Requirements 5.6**

**Property 26: Prediction freshness**
*For any* cached price prediction older than 24 hours, when requested, the Price_Predictor should generate a new prediction with updated data.
**Validates: Requirements 5.7**

### System Integration Properties

**Property 27: Non-disruptive messaging integration**
*For any* message sent through the system, the Smart_Reply_Engine integration should not prevent or delay the message from being delivered to the recipient.
**Validates: Requirements 6.1**

**Property 28: Asynchronous translation processing**
*For any* message sent, the Translation_Service should process the translation asynchronously such that message delivery completes before translation finishes.
**Validates: Requirements 6.2**

**Property 29: Graceful AI service degradation**
*For any* scenario where AI services are unavailable or return errors, the Messaging_System should continue to function with core messaging capabilities (send, receive, read receipts).
**Validates: Requirements 6.3**

**Property 30: Loading indicator display**
*For any* AI processing operation that takes longer than 1 second, the Messaging_System should display a loading indicator to the user.
**Validates: Requirements 6.5**

**Property 31: AI service logging**
*For any* AI service request (smart reply, translation, sentiment, deal summary, price prediction), the system should create a log entry containing the request parameters, response, and any errors.
**Validates: Requirements 6.6**

**Property 32: Feature prioritization**
*For any* scenario where multiple AI features are triggered simultaneously, critical features (message delivery, translation) should complete before supplementary features (sentiment analysis, smart replies).
**Validates: Requirements 6.7**

### Data Privacy Properties

**Property 33: Minimal AI data retention**
*For any* message processed by AI services, the system should not store the message content in AI-specific storage beyond what's necessary for feature functionality (caching with TTL).
**Validates: Requirements 7.2**

**Property 34: Cascade deletion of AI data**
*For any* conversation that is deleted, the system should also remove all associated AI-generated data including deal summaries, sentiment analysis, and cached translations.
**Validates: Requirements 7.4**

**Property 35: Aggregated market data privacy**
*For any* price prediction, the underlying market data should be aggregated such that individual farmer pricing strategies cannot be identified from the prediction output.
**Validates: Requirements 7.5**

**Property 36: Automatic AI data purging**
*For any* AI analysis data (sentiment, summaries, cached translations) older than 90 days, the system should automatically purge it from the database.
**Validates: Requirements 7.6**

## Error Handling

### AI Service Failures

**Circuit Breaker Pattern:**
- Implement circuit breaker for external API calls (OpenAI, Google Translate)
- After 5 consecutive failures, open circuit for 60 seconds
- Half-open state allows one test request before fully closing
- Prevents cascading failures and reduces API costs during outages

**Fallback Strategies:**

1. **Smart Reply Engine Failure:**
   - Fall back to template-based replies for common scenarios
   - Display generic suggestions: "Let me check and get back to you", "Could you provide more details?"
   - Log failure and continue message delivery

2. **Translation Service Failure:**
   - Display original message with "Translation unavailable" notice
   - Offer manual retry button
   - Cache original language for retry attempts

3. **Sentiment Analysis Failure:**
   - Default to Neutral sentiment
   - Hide sentiment indicator rather than showing error
   - Continue message display normally

4. **Deal Summarizer Failure:**
   - Allow manual summary creation by users
   - Provide form to fill in deal details
   - Log failure for debugging

5. **Price Predictor Failure:**
   - Show category-wide averages as fallback
   - Display notice: "Limited data available"
   - Allow farmer to proceed with manual pricing

### Timeout Handling

All AI service calls have strict timeouts:
- Smart Reply: 5 seconds (requirement: 2 seconds, buffer for retries)
- Translation: 3 seconds (requirement: 1 second, buffer for retries)
- Sentiment: 2 seconds (requirement: 500ms, buffer for retries)
- Deal Summary: 5 seconds (requirement: 3 seconds, buffer for retries)
- Price Prediction: 10 seconds (complex calculation, no hard requirement)

On timeout:
- Cancel request
- Return fallback response
- Log timeout event
- Increment failure counter for circuit breaker

### Rate Limiting

**External API Rate Limits:**
- OpenAI: 3,500 requests/minute (GPT-3.5-turbo)
- Google Translate: 500,000 characters/day

**Mitigation Strategies:**
- Implement request queuing with priority levels
- Cache aggressively (Redis with appropriate TTLs)
- Batch requests when possible
- Use cheaper models for non-critical features
- Implement user-level rate limiting (max 10 AI requests/minute per user)

### Data Validation

**Input Validation:**
- Sanitize all user input before sending to AI services
- Limit message length for AI processing (max 2000 characters)
- Validate conversation context size (max 10 messages)
- Check product data completeness before price prediction

**Output Validation:**
- Verify AI responses match expected schema
- Validate confidence scores are in range [0, 1]
- Check for injection attacks in AI-generated content
- Sanitize AI responses before displaying to users

### Error Logging and Monitoring

**Structured Logging:**
```typescript
interface AIServiceLog {
  timestamp: Date
  service: 'smart_reply' | 'translation' | 'sentiment' | 'deal_summary' | 'price_prediction'
  operation: string
  userId: string
  requestId: string
  duration: number
  success: boolean
  error?: {
    code: string
    message: string
    stack?: string
  }
  metadata: Record<string, any>
}
```

**Monitoring Metrics:**
- AI service response times (p50, p95, p99)
- Success/failure rates per service
- Cache hit rates
- External API quota usage
- Circuit breaker state changes
- User-facing error rates

**Alerting Thresholds:**
- Error rate > 5% for any service
- Response time p95 > 2x requirement
- Cache hit rate < 60%
- Circuit breaker open for > 5 minutes
- API quota usage > 80%

## Testing Strategy

### Dual Testing Approach

This system requires both unit tests and property-based tests to ensure comprehensive coverage:

**Unit Tests** focus on:
- Specific examples of AI service responses
- Edge cases (empty messages, very long messages, special characters)
- Error conditions (API failures, timeouts, invalid responses)
- Integration points between components
- UI behavior for specific sentiment types (angry, urgent)

**Property-Based Tests** focus on:
- Universal properties that hold for all inputs
- Comprehensive input coverage through randomization
- Performance requirements across varied inputs
- Data integrity and consistency
- Round-trip properties (translation, serialization)

Both approaches are complementary and necessary. Unit tests catch concrete bugs and validate specific scenarios, while property tests verify general correctness across the input space.

### Property-Based Testing Configuration

**Testing Library:** Use `fast-check` for JavaScript/TypeScript property-based testing

**Test Configuration:**
- Minimum 100 iterations per property test (due to randomization)
- Each property test must reference its design document property
- Tag format: `// Feature: ai-messaging-and-pricing-intelligence, Property {number}: {property_text}`

**Example Property Test Structure:**

```typescript
import fc from 'fast-check'

describe('Smart Reply Engine Properties', () => {
  // Feature: ai-messaging-and-pricing-intelligence, Property 1: Smart reply generation completeness and performance
  it('should generate at least 3 replies within 2 seconds for any buyer message', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 10, maxLength: 500 }), // buyer message
        fc.array(messageArbitrary, { maxLength: 10 }), // conversation context
        async (buyerMessage, context) => {
          const startTime = Date.now()
          const replies = await smartReplyEngine.generateReplies(buyerMessage, context)
          const duration = Date.now() - startTime
          
          expect(replies.length).toBeGreaterThanOrEqual(3)
          expect(duration).toBeLessThan(2000)
        }
      ),
      { numRuns: 100 }
    )
  })
  
  // Feature: ai-messaging-and-pricing-intelligence, Property 2: Pricing-related reply inclusion
  it('should include pricing reply for messages with pricing keywords', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.oneof(
          fc.constant('Can you give discount?'),
          fc.constant('What is your best price?'),
          fc.constant('How much for bulk order?')
        ).chain(template => 
          fc.string().map(extra => `${template} ${extra}`)
        ),
        async (buyerMessage) => {
          const replies = await smartReplyEngine.generateReplies(buyerMessage, [])
          const hasPricingReply = replies.some(r => r.category === 'pricing')
          
          expect(hasPricingReply).toBe(true)
        }
      ),
      { numRuns: 100 }
    )
  })
})
```

### Test Data Generators

**Arbitrary Generators for Property Tests:**

```typescript
// Message generator
const messageArbitrary = fc.record({
  sender: fc.record({
    _id: fc.hexaString({ minLength: 24, maxLength: 24 }),
    role: fc.constantFrom('farmer', 'consumer'),
    name: fc.string({ minLength: 3, maxLength: 50 })
  }),
  content: fc.string({ minLength: 1, maxLength: 500 }),
  createdAt: fc.date()
})

// Product generator
const productArbitrary = fc.record({
  name: fc.constantFrom('Tomatoes', 'Onions', 'Potatoes', 'Rice', 'Wheat'),
  price: fc.integer({ min: 10, max: 100 }),
  unit: fc.constantFrom('kg', 'ton', 'quintal'),
  quantityAvailable: fc.integer({ min: 1, max: 1000 }),
  category: fc.hexaString({ minLength: 24, maxLength: 24 })
})

// Language generator
const languageArbitrary = fc.constantFrom('en', 'te', 'hi')

// Sentiment generator
const sentimentArbitrary = fc.constantFrom('positive', 'neutral', 'urgent', 'angry')

// Deal conversation generator (contains deal keywords)
const dealConversationArbitrary = fc.array(
  fc.record({
    role: fc.constantFrom('farmer', 'consumer'),
    content: fc.oneof(
      fc.constant('I need 100kg of tomatoes'),
      fc.constant('Can you deliver by next week?'),
      fc.constant('I can offer ₹20 per kg'),
      fc.constant('That works for me')
    )
  }),
  { minLength: 4, maxLength: 15 }
)
```

### Integration Testing

**Socket.IO Integration Tests:**
- Test smart reply suggestions are emitted correctly
- Test translated messages are delivered to recipients
- Test sentiment indicators are sent with messages
- Test deal summaries are broadcast to conversation participants

**Database Integration Tests:**
- Test price predictions query historical data correctly
- Test deal summaries are stored and retrieved
- Test AI data is deleted when conversations are deleted
- Test automatic purging of old AI data

**External API Integration Tests:**
- Mock OpenAI and Google Translate APIs
- Test retry logic and circuit breaker behavior
- Test rate limiting and quota management
- Test fallback behavior when APIs are unavailable

### Performance Testing

**Load Testing Scenarios:**
- 100 concurrent users sending messages with AI features enabled
- Measure response times for each AI service under load
- Verify cache hit rates improve with repeated requests
- Test database query performance with large historical datasets

**Stress Testing:**
- Simulate API failures and measure recovery time
- Test circuit breaker behavior under sustained failures
- Verify system remains stable when AI services are slow
- Test memory usage with large conversation histories

### End-to-End Testing

**User Flows:**
1. Buyer sends message → Farmer receives with translation and sentiment → Farmer selects smart reply → Buyer receives translated reply
2. Farmer creates product listing → Views price prediction → Adjusts price based on recommendation → Saves listing
3. Buyer and farmer negotiate deal → System generates summary → Both parties confirm → Summary linked to order

**Cross-Feature Testing:**
- Test all AI features working together in a single conversation
- Verify features don't interfere with each other
- Test performance when all features are active simultaneously
- Verify graceful degradation when some features fail

### Test Coverage Goals

- Unit test coverage: > 80% for all AI service modules
- Property test coverage: All 36 correctness properties implemented
- Integration test coverage: All API endpoints and Socket.IO events
- E2E test coverage: All critical user flows

### Continuous Testing

**CI/CD Pipeline:**
- Run unit tests on every commit
- Run property tests (with reduced iterations: 20) on every PR
- Run full property tests (100 iterations) nightly
- Run integration tests before deployment
- Run E2E tests in staging environment

**Test Data Management:**
- Seed test database with realistic historical data
- Generate synthetic conversations for testing
- Anonymize production data for testing (if used)
- Maintain separate test API keys for external services
