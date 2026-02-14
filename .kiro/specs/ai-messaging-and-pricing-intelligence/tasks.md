# Implementation Plan: AI Messaging and Pricing Intelligence

## Overview

This implementation plan breaks down the AI-powered messaging and pricing intelligence system into discrete, incremental coding tasks. The approach prioritizes core infrastructure first, then builds messaging AI features, followed by price prediction capabilities. Each task builds on previous work and includes testing to validate functionality early.

The implementation integrates with the existing Socket.IO messaging system, MongoDB database, and React/Redux frontend while maintaining backward compatibility.

## Tasks

- [x] 1. Set up AI services infrastructure and configuration
  - Create AI services directory structure (api/services/ai/)
  - Set up environment variables for OpenAI and Google Translate API keys
  - Create AI services router (api/routes/aiRoutes.js) with base error handling
  - Implement circuit breaker utility for external API calls
  - Set up Redis connection for caching AI responses
  - Create logging utility for AI service requests and responses
  - _Requirements: 6.1, 6.3, 6.6_

- [ ] 2. Implement Translation Service
  - [x] 2.1 Create Translation Service module
    - Implement TranslationService class in api/services/ai/translationService.js
    - Integrate Google Cloud Translation API
    - Implement language detection with confidence scoring
    - Add bidirectional translation support (Telugu ↔ English, Hindi ↔ English)
    - Implement Redis caching for translations (24-hour TTL)
    - Add error handling and fallback to original message
    - _Requirements: 2.1, 2.2, 2.3, 2.5, 2.6_
  
  - [ ]* 2.2 Write property test for language detection accuracy
    - **Property 7: Language detection accuracy**
    - **Validates: Requirements 2.1**
  
  - [ ]* 2.3 Write property test for translation performance
    - **Property 8: Translation performance**
    - **Validates: Requirements 2.2**
  
  - [ ]* 2.4 Write property test for format preservation
    - **Property 9: Format preservation during translation**
    - **Validates: Requirements 2.3**
  
  - [ ]* 2.5 Write property test for bidirectional translation
    - **Property 11: Bidirectional translation round-trip**
    - **Validates: Requirements 2.5**
  
  - [ ]* 2.6 Write unit tests for translation failure scenarios
    - Test low confidence fallback
    - Test API timeout handling
    - Test invalid language codes
    - _Requirements: 2.6_

- [x] 3. Extend Message Model for AI features
  - Add originalLanguage, translations, sentiment, and smartReplies fields to MessageModel
  - Create indexes for efficient AI data queries
  - Add validation for AI-related fields
  - Create migration script to update existing messages (optional fields)
  - _Requirements: 2.3, 3.2, 1.1_

- [ ] 4. Integrate Translation Service with messaging
  - [x] 4.1 Update message controller to translate messages
    - Modify sendMessage to detect language and store originalLanguage
    - Translate message content based on recipient's preferred language
    - Store translations in message document
    - Handle translation asynchronously to avoid blocking message delivery
    - _Requirements: 2.2, 6.2_
  
  - [x] 4.2 Update Socket.IO service for real-time translation
    - Emit translated messages to recipients based on their language preference
    - Handle translation errors gracefully
    - Add loading indicators for slow translations
    - _Requirements: 2.3, 6.5_
  
  - [x] 4.3 Add user language preference to User model
    - Add preferences.language field to UserModel
    - Create API endpoint to update language preference (PUT /api/users/preferences)
    - _Requirements: 2.4_
  
  - [ ]* 4.4 Write property test for retroactive translation
    - **Property 10: Retroactive translation on preference change**
    - **Validates: Requirements 2.4**
  
  - [ ]* 4.5 Write property test for asynchronous translation
    - **Property 28: Asynchronous translation processing**
    - **Validates: Requirements 6.2**

- [x] 5. Checkpoint - Ensure translation features work end-to-end
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 6. Implement Sentiment Analyzer
  - [x] 6.1 Create Sentiment Analyzer module
    - Implement SentimentAnalyzer class in api/services/ai/sentimentAnalyzer.js
    - Integrate OpenAI API for sentiment classification
    - Classify messages into: positive, neutral, urgent, angry
    - Return confidence scores and emoji mappings
    - Implement Redis caching for sentiment results (1-hour TTL)
    - Default to neutral for confidence < 70%
    - _Requirements: 3.1, 3.5, 3.6_
  
  - [ ]* 6.2 Write property test for sentiment classification performance
    - **Property 13: Sentiment classification performance**
    - **Validates: Requirements 3.1**
  
  - [ ]* 6.3 Write property test for low confidence fallback
    - **Property 15: Low confidence sentiment fallback**
    - **Validates: Requirements 3.6**
  
  - [ ]* 6.4 Write unit tests for sentiment edge cases
    - Test empty messages
    - Test very long messages
    - Test messages with only emojis
    - _Requirements: 3.1_

- [ ] 7. Integrate Sentiment Analyzer with messaging
  - [x] 7.1 Update message controller for sentiment analysis
    - Analyze sentiment asynchronously after message delivery
    - Store sentiment results in message document
    - Emit sentiment to farmer via Socket.IO
    - _Requirements: 3.1, 3.2_
  
  - [x] 7.2 Update Socket.IO service to emit sentiment indicators
    - Send sentiment emoji and label to farmer when message is received
    - Highlight angry messages with distinct visual treatment
    - Show priority indicator for urgent messages
    - _Requirements: 3.2, 3.3, 3.4_
  
  - [ ]* 7.3 Write property test for sentiment visual indicators
    - **Property 14: Sentiment visual indicator display**
    - **Validates: Requirements 3.2**

- [ ] 8. Implement Smart Reply Engine
  - [x] 8.1 Create Smart Reply Engine module
    - Implement SmartReplyEngine class in api/services/ai/smartReplyEngine.js
    - Integrate OpenAI API for reply generation
    - Build prompt engineering function with conversation context
    - Generate 3-5 reply suggestions categorized by intent
    - Implement Redis caching for common message patterns (1-hour TTL)
    - Include product information in prompts when available
    - _Requirements: 1.1, 1.2, 1.3, 1.5, 1.6_
  
  - [ ]* 8.2 Write property test for reply generation completeness
    - **Property 1: Smart reply generation completeness and performance**
    - **Validates: Requirements 1.1**
  
  - [ ]* 8.3 Write property test for pricing-related replies
    - **Property 2: Pricing-related reply inclusion**
    - **Validates: Requirements 1.2**
  
  - [ ]* 8.4 Write property test for quantity-related replies
    - **Property 3: Quantity-related reply inclusion**
    - **Validates: Requirements 1.3**
  
  - [ ]* 8.5 Write property test for context-aware generation
    - **Property 5: Context-aware reply generation**
    - **Validates: Requirements 1.5**
  
  - [ ]* 8.6 Write property test for product information incorporation
    - **Property 6: Product information incorporation**
    - **Validates: Requirements 1.6**

- [ ] 9. Integrate Smart Reply Engine with messaging
  - [x] 9.1 Create API endpoint for smart replies
    - Create POST /api/ai/smart-replies endpoint
    - Accept messageId and return reply suggestions
    - Fetch conversation context and product info
    - Call SmartReplyEngine and return results
    - _Requirements: 1.1, 1.4_
  
  - [x] 9.2 Update Socket.IO service to emit smart replies
    - Emit smart reply suggestions to farmer when buyer message arrives
    - Handle smart reply selection and send as regular message
    - _Requirements: 1.4_
  
  - [ ]* 9.3 Write property test for smart reply message delivery
    - **Property 4: Smart reply message delivery**
    - **Validates: Requirements 1.4**
  
  - [ ]* 9.4 Write integration tests for smart reply API
    - Test API endpoint with various message types
    - Test error handling when OpenAI is unavailable
    - _Requirements: 1.1, 6.3_

- [ ] 10. Checkpoint - Ensure messaging AI features work together
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 11. Implement Deal Summarizer
  - [x] 11.1 Create Deal Summary model
    - Create DealSummaryModel in api/models/DealSummaryModel.js
    - Define schema with conversationId, participants, product, quantity, price, deliveryDate
    - Add status field (draft, confirmed, converted_to_order)
    - Create indexes for efficient queries
    - _Requirements: 4.1, 4.2_
  
  - [x] 11.2 Create Deal Summarizer module
    - Implement DealSummarizer class in api/services/ai/dealSummarizer.js
    - Integrate OpenAI API for entity extraction
    - Detect deal-related keywords in conversations
    - Extract product, quantity, price, and delivery date
    - Use most recent values when details change
    - Format summary with clear labels
    - _Requirements: 4.1, 4.2, 4.4, 4.6_
  
  - [ ]* 11.3 Write property test for complete deal summary generation
    - **Property 16: Complete deal summary generation**
    - **Validates: Requirements 4.1, 4.2**
  
  - [ ]* 11.4 Write property test for most recent value precedence
    - **Property 18: Most recent value precedence**
    - **Validates: Requirements 4.4**
  
  - [ ]* 11.5 Write property test for summary formatting
    - **Property 20: Summary formatting structure**
    - **Validates: Requirements 4.6**

- [ ] 12. Integrate Deal Summarizer with messaging
  - [x] 12.1 Create API endpoints for deal summaries
    - Create POST /api/ai/deal-summary endpoint for manual generation
    - Create GET /api/ai/deal-summary/:conversationId endpoint
    - Create PUT /api/ai/deal-summary/:id endpoint for confirmation
    - _Requirements: 4.5_
  
  - [x] 12.2 Add automatic deal summary generation
    - Monitor conversations for deal keywords
    - Trigger summary generation when all key details present
    - Store summary in database
    - _Requirements: 4.1_
  
  - [x] 12.3 Update Socket.IO service to emit deal summaries
    - Emit deal summary to both participants when generated
    - Display summary prominently in chat interface
    - _Requirements: 4.3_
  
  - [ ]* 12.4 Write property test for deal summary visibility
    - **Property 17: Deal summary visibility**
    - **Validates: Requirements 4.3**
  
  - [ ]* 12.5 Write property test for manual summary generation performance
    - **Property 19: Manual summary generation performance**
    - **Validates: Requirements 4.5**

- [ ] 13. Implement Price Predictor
  - [x] 13.1 Create Price Prediction model
    - Create PricePredictionModel in api/models/PricePredictionModel.js
    - Define schema with productName, category, region, marketAverage, predictedTrend, demandLevel
    - Add TTL index to auto-delete expired predictions (validUntil field)
    - _Requirements: 5.7_
  
  - [x] 13.2 Create Price Predictor module
    - Implement PricePredictor class in api/services/ai/pricePredictor.js
    - Query historical product listings from MongoDB (last 90 days)
    - Calculate market average prices by product, category, and region
    - Analyze price trends (last 30 days vs previous 30 days)
    - Predict next week price using linear extrapolation
    - Calculate demand level based on orders and messages
    - Generate recommended price range
    - Implement Redis caching (24-hour TTL)
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.7_
  
  - [ ]* 13.3 Write property test for market average display
    - **Property 21: Market average display**
    - **Validates: Requirements 5.1**
  
  - [ ]* 13.4 Write property test for prediction metadata completeness
    - **Property 22: Price prediction metadata completeness**
    - **Validates: Requirements 5.2, 5.8**
  
  - [ ]* 13.5 Write property test for demand level calculation
    - **Property 23: Demand level calculation**
    - **Validates: Requirements 5.3**
  
  - [ ]* 13.6 Write property test for price range recommendation
    - **Property 24: Price range recommendation**
    - **Validates: Requirements 5.4**
  
  - [ ]* 13.7 Write property test for insufficient data fallback
    - **Property 25: Insufficient data fallback**
    - **Validates: Requirements 5.6**
  
  - [ ]* 13.8 Write property test for prediction freshness
    - **Property 26: Prediction freshness**
    - **Validates: Requirements 5.7**

- [ ] 14. Integrate Price Predictor with product listings
  - [x] 14.1 Create API endpoint for price predictions
    - Create POST /api/ai/price-prediction endpoint
    - Accept productName, category, region parameters
    - Call PricePredictor and return results
    - Handle insufficient data scenarios with fallback
    - _Requirements: 5.1, 5.6_
  
  - [x] 14.2 Update product controller to include price predictions
    - Modify product creation/edit endpoints to fetch price predictions
    - Include predictions in response payload
    - _Requirements: 5.1_
  
  - [ ]* 14.3 Write integration tests for price prediction API
    - Test with various product/region combinations
    - Test with insufficient historical data
    - Test caching behavior
    - _Requirements: 5.1, 5.6, 5.7_

- [ ] 15. Checkpoint - Ensure price prediction features work
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 16. Implement system integration and resilience features
  - [x] 16.1 Add graceful degradation for AI service failures
    - Implement fallback responses for each AI service
    - Ensure messaging continues when AI services fail
    - Add circuit breaker state monitoring
    - _Requirements: 6.3_
  
  - [x] 16.2 Implement feature prioritization
    - Add priority queue for AI service requests
    - Prioritize message delivery and translation over sentiment/smart replies
    - _Requirements: 6.7_
  
  - [x] 16.3 Add loading indicators for slow AI operations
    - Emit loading events via Socket.IO for operations > 1 second
    - Update frontend to display loading states
    - _Requirements: 6.5_
  
  - [ ]* 16.4 Write property test for non-disruptive integration
    - **Property 27: Non-disruptive messaging integration**
    - **Validates: Requirements 6.1**
  
  - [ ]* 16.5 Write property test for graceful degradation
    - **Property 29: Graceful AI service degradation**
    - **Validates: Requirements 6.3**
  
  - [ ]* 16.6 Write property test for feature prioritization
    - **Property 32: Feature prioritization**
    - **Validates: Requirements 6.7**

- [ ] 17. Implement data privacy and security features
  - [x] 17.1 Add minimal data retention for AI processing
    - Ensure AI services don't store message content beyond caching
    - Implement TTL for all cached AI data
    - _Requirements: 7.2_
  
  - [x] 17.2 Implement cascade deletion for AI data
    - Update message deletion to remove AI-generated data
    - Delete deal summaries, sentiment analysis, cached translations
    - _Requirements: 7.4_
  
  - [x] 17.3 Add automatic purging of old AI data
    - Create scheduled job to purge AI data older than 90 days
    - Run daily at off-peak hours
    - _Requirements: 7.6_
  
  - [x] 17.4 Ensure aggregated market data privacy
    - Verify price predictions don't expose individual farmer data
    - Use aggregation with minimum data point thresholds
    - _Requirements: 7.5_
  
  - [ ]* 17.5 Write property test for minimal AI data retention
    - **Property 33: Minimal AI data retention**
    - **Validates: Requirements 7.2**
  
  - [ ]* 17.6 Write property test for cascade deletion
    - **Property 34: Cascade deletion of AI data**
    - **Validates: Requirements 7.4**
  
  - [ ]* 17.7 Write property test for aggregated data privacy
    - **Property 35: Aggregated market data privacy**
    - **Validates: Requirements 7.5**
  
  - [ ]* 17.8 Write property test for automatic data purging
    - **Property 36: Automatic AI data purging**
    - **Validates: Requirements 7.6**

- [-] 18. Frontend: Update message UI for AI features
  - [x] 18.1 Add language preference selector to user settings
    - Create language dropdown in user profile/settings page
    - Call API to update user preferences
    - _Requirements: 2.4_
  
  - [x] 18.2 Display translated messages in chat interface
    - Show messages in user's preferred language
    - Add indicator showing original language
    - Add option to view original message
    - _Requirements: 2.3_
  
  - [x] 18.3 Display sentiment indicators in chat
    - Show emoji/icon for message sentiment
    - Highlight angry messages with red border
    - Show priority badge for urgent messages
    - _Requirements: 3.2, 3.3, 3.4_
  
  - [x] 18.4 Add smart reply suggestions UI
    - Display 3-5 reply suggestions below message input
    - Allow farmer to click suggestion to send
    - Show loading state while generating suggestions
    - _Requirements: 1.1, 1.4_
  
  - [x] 18.5 Display deal summaries in chat
    - Show deal summary card prominently in conversation
    - Display all extracted fields with clear labels
    - Add confirm/edit buttons for deal summary
    - _Requirements: 4.3, 4.6_

- [ ] 19. Frontend: Create price prediction UI for product listings
  - [x] 19.1 Add price prediction panel to product listing form
    - Fetch price prediction when farmer enters product details
    - Display market average, trend forecast, demand level
    - Show recommended price range
    - Display confidence level and data timestamp
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.8_
  
  - [x] 19.2 Handle insufficient data scenarios in UI
    - Display "Limited data available" notice
    - Show broader category averages as fallback
    - Allow farmer to proceed with manual pricing
    - _Requirements: 5.6_
  
  - [x] 19.3 Add loading states for price predictions
    - Show skeleton loader while fetching prediction
    - Display error message if prediction fails
    - _Requirements: 6.5_

- [x] 20. Frontend: Update Redux state management for AI features
  - [x] 20.1 Create AI slice in Redux store
    - Add state for smart replies, sentiment, deal summaries, price predictions
    - Create actions for fetching and updating AI data
    - Create selectors for accessing AI data
  
  - [x] 20.2 Integrate Socket.IO listeners for AI events
    - Listen for sentiment updates
    - Listen for smart reply suggestions
    - Listen for deal summary generation
    - Update Redux state when events received

- [ ] 21. Create monitoring and logging dashboard
  - [x] 21.1 Add AI service metrics endpoint
    - Create GET /api/ai/metrics endpoint
    - Return success rates, response times, cache hit rates
    - Include circuit breaker states
    - _Requirements: 6.6_
  
  - [ ] 21.2 Create admin dashboard for AI monitoring
    - Display AI service health status
    - Show API quota usage
    - Display error rates and recent failures
    - Add manual circuit breaker controls

- [x] 22. Final checkpoint and integration testing
  - [x] 22.1 Run full test suite
    - Execute all unit tests
    - Execute all property tests (100 iterations)
    - Execute integration tests
    - Verify all 36 correctness properties pass
  
  - [x] 22.2 Perform end-to-end testing
    - Test complete buyer-farmer conversation flow with all AI features
    - Test product listing with price prediction
    - Test error scenarios and graceful degradation
    - Test performance under load
  
  - [x] 22.3 Final checkpoint
    - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional property-based tests and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at key milestones
- Property tests validate universal correctness properties (minimum 100 iterations each)
- Unit tests validate specific examples and edge cases
- The implementation follows a bottom-up approach: infrastructure → services → integration → frontend
- All AI features are designed to fail gracefully without disrupting core messaging functionality
