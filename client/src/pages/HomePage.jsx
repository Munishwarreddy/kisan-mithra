"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../redux/slices/productSlice";
import { getAllFarmers } from "../redux/slices/farmerSlice";
import { getCategories } from "../redux/slices/categorySlice";
import ProductCard from "../components/ProductCard";
import FarmerCard from "../components/FarmerCard";
import Loader from "../components/Loader";
import "../styles/animations.css";
import { 
  FaLeaf, 
  FaUsers, 
  FaShoppingBasket, 
  FaHandshake,
  FaTractor,
  FaMapMarkerAlt,
  FaStar,
  FaArrowRight,
  FaSeedling,
  FaSearch,
  FaShoppingCart,
  FaTruck,
  FaChevronDown,
  FaChevronUp,
  FaQuestionCircle
} from "react-icons/fa";

const HomePage = () => {
  const dispatch = useDispatch();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const { products, loading: productLoading } = useSelector(
    (state) => state.products
  );
  const { farmers, loading: farmerLoading } = useSelector(
    (state) => state.farmers
  );


  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Organic Farmer",
      content: "KisanMithra transformed my business. Direct connection with consumers means better prices and no middlemen. My income increased by 60% in just 6 months.",
      rating: 5,
      location: "Punjab"
    },
    {
      name: "Priya Sharma",
      role: "Regular Customer",
      content: "The freshness is unmatched! Knowing exactly where my food comes from gives me peace of mind. Supporting local farmers has never been easier.",
      rating: 5,
      location: "Mumbai"
    },
    {
      name: "Amit Patel",
      role: "Vegetable Farmer",
      content: "Easy to use platform with great support. I can manage my products, track orders, and communicate with customers all in one place.",
      rating: 5,
      location: "Gujarat"
    }
  ];

  const stats = [
    { number: "2,500+", label: "Active Farmers", icon: FaUsers },
    { number: "50,000+", label: "Happy Customers", icon: FaShoppingBasket },
    { number: "150+", label: "Cities Covered", icon: FaMapMarkerAlt },
    { number: "4.9★", label: "Customer Rating", icon: FaStar }
  ];

  const faqs = [
    {
      question: "What is KisanMithra?",
      answer: "KisanMithra is a direct farm-to-table marketplace that connects farmers with buyers, eliminating middlemen. We empower farmers to sell their produce directly to consumers at fair prices while ensuring buyers get fresh, quality products."
    },
    {
      question: "How does KisanMithra benefit farmers?",
      answer: "Farmers get better prices by selling directly to consumers without middlemen taking a cut. They have full control over their pricing, can build direct relationships with customers, and receive payments faster. Our platform also provides tools to manage inventory and track orders easily."
    },
    {
      question: "Is the produce really fresh?",
      answer: "Yes! All produce is harvested at peak ripeness and delivered within 24 hours. You can see exactly where your food comes from by viewing farmer profiles, including their location, farming practices, and specializations."
    },
    {
      question: "How do I place an order?",
      answer: "Simply browse our farmers and their products, add items to your cart, and complete your order securely. You can track your order status and communicate directly with farmers through our messaging system."
    },
    {
      question: "What areas do you serve?",
      answer: "We currently serve 150+ cities across India, with a strong presence in Andhra Pradesh and Telangana. We're continuously expanding to new regions to connect more farmers with buyers."
    },
    {
      question: "How do payments work?",
      answer: "We offer secure payment options including credit/debit cards, UPI, and net banking. Farmers receive their payments directly after order completion, ensuring fair and timely compensation for their hard work."
    },
    {
      question: "Can I contact farmers directly?",
      answer: "Absolutely! Our platform includes a built-in messaging system that allows you to communicate directly with farmers. You can ask questions about their products, farming practices, or place custom orders."
    },
    {
      question: "What if I'm not satisfied with my order?",
      answer: "Customer satisfaction is our priority. If you're not happy with your order, please contact us within 24 hours of delivery. We'll work with you and the farmer to resolve any issues promptly."
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  useEffect(() => {
    dispatch(getProducts({ limit: 8 }));
    dispatch(getAllFarmers());
  }, [dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="overflow-hidden">
      {/* Hero Section - Bridging the Gap Design */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-100/40 to-transparent rounded-bl-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-emerald-200/30 to-transparent rounded-tr-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Trust Badge */}
              <div className="inline-flex items-center bg-white/90 backdrop-blur-sm text-green-700 text-sm font-semibold rounded-full px-5 py-2 shadow-md">
                <FaStar className="mr-2 text-green-600" />
                <span>Trusted by 50,000+ Farmers & Buyers</span>
              </div>
              
              {/* Main Heading */}
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="text-gray-900">Bridging the Gap</span>
                <br />
                <span className="text-gray-900">Between </span>
                <span className="text-green-600">Farmers</span>
                <br />
                <span className="text-gray-900">and </span>
                <span className="text-green-600">Buyers</span>
              </h1>
              
              {/* Description */}
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl">
                KisanMithra empowers farmers to sell directly to buyers, eliminating middlemen and ensuring fair prices. Join thousands who are transforming agriculture commerce.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  Start Selling Now
                </Link>
                
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-green-700 bg-white border-2 border-green-200 hover:border-green-300 hover:bg-green-50 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  Explore Marketplace
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-green-600">50K+</div>
                  <div className="text-sm text-gray-600 font-medium">Active Farmers</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-green-600">15K+</div>
                  <div className="text-sm text-gray-600 font-medium">Verified Buyers</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-green-600">₹500Cr+</div>
                  <div className="text-sm text-gray-600 font-medium">Transactions</div>
                </div>
              </div>
            </div>

            {/* Right Content - Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://pub-141831e61e69445289222976a15b6fb3.r2.dev/Image_to_url_V2/Screenshot-2026-02-14-085302-imagetourl.cloud-1771039516962-u94b6c.png" 
                  alt="Happy Farmer with Fresh Produce"
                  className="w-full h-[600px] object-cover"
                />
                {/* Overlay Badge */}
                <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                      <FaHandshake className="text-green-600 text-2xl" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">2.5L+</div>
                      <div className="text-sm text-gray-600 font-medium">Successful Deals</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-green-200 rounded-full blur-2xl opacity-50"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-emerald-200 rounded-full blur-2xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Active Farmers */}
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-green-600 text-3xl" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">100+</div>
              <div className="text-gray-600 font-medium">Active Farmers</div>
            </div>

            {/* Verified Buyers */}
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShoppingCart className="text-orange-600 text-3xl" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">1000+</div>
              <div className="text-gray-600 font-medium">Verified Buyers</div>
            </div>

            {/* Products Sold */}
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShoppingBasket className="text-green-600 text-3xl" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">1000+</div>
              <div className="text-gray-600 font-medium">Products</div>
            </div>

            {/* Cities Covered */}
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMapMarkerAlt className="text-orange-600 text-3xl" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">100+</div>
              <div className="text-gray-600 font-medium">Cities Covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-white to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-green-50 text-green-700 text-sm font-semibold rounded-full px-6 py-2.5 mb-4 border border-green-200">
              <FaLeaf className="mr-2" />
              <span>Platform Features</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Powerful features designed to make agricultural trading simple, transparent, and profitable for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Direct Connection */}
            <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <FaHandshake className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Direct Connection</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Connect directly with verified buyers and farmers. No middlemen, no hidden charges. Get the best prices for your produce.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Verified profiles</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Real-time chat</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Negotiation tools</span>
                </li>
              </ul>
            </div>

            {/* Quality Assurance */}
            <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <FaSeedling className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Quality Assurance</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Every product goes through strict quality checks. We ensure only the best produce reaches buyers with complete transparency.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-orange-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Quality certificates</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-orange-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Product grading</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-orange-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Lab testing reports</span>
                </li>
              </ul>
            </div>

            {/* Instant Payments */}
            <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <FaShoppingCart className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Instant Payments</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Get paid instantly after delivery confirmation. Secure payment gateway with multiple payment options for your convenience.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>UPI integration</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Bank transfer</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Payment protection</span>
                </li>
              </ul>
            </div>

            {/* Logistics Support */}
            <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <FaTruck className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Logistics Support</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Integrated logistics network for seamless delivery. Track your shipments in real-time from farm to destination.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-orange-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Cold storage</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-orange-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>GPS tracking</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-orange-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Insurance coverage</span>
                </li>
              </ul>
            </div>

            {/* Market Insights */}
            <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <FaSearch className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Market Insights</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Real-time market prices, demand forecasts, and analytics to help you make informed decisions and maximize profits.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Price trends</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Demand analytics</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Weather updates</span>
                </li>
              </ul>
            </div>

            {/* 24/7 Support */}
            <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <FaQuestionCircle className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">24/7 Support</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Dedicated support team available round the clock in multiple languages to assist you with any queries or issues.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-orange-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Phone support</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-orange-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Live chat</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-orange-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>Video assistance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose KisanMithra Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Why Choose KisanMithra?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the benefits of direct farm-to-table connections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: FaLeaf,
                title: "Fresh & Organic",
                description: "Harvested at peak ripeness and delivered within 24 hours",
                color: "from-green-500 to-emerald-600"
              },
              {
                icon: FaUsers,
                title: "Support Farmers",
                description: "Fair prices that directly benefit local farming families",
                color: "from-emerald-500 to-teal-600"
              },
              {
                icon: FaShoppingBasket,
                title: "Wide Selection",
                description: "Diverse range of seasonal produce and farm products",
                color: "from-teal-500 to-cyan-600"
              },
              {
                icon: FaHandshake,
                title: "Direct Connection",
                description: "Build relationships and learn about your food's journey",
                color: "from-cyan-500 to-blue-600"
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How KisanMithra Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              How KisanMithra Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started in just 4 simple steps and start trading within minutes
            </p>
          </div>

          <div className="space-y-20">
            {/* Step 1 - Register Your Account */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <img 
                  src="https://pub-141831e61e69445289222976a15b6fb3.r2.dev/Image_to_url_V2/Screenshot-2026-02-13-224937-imagetourl.cloud-1771039912626-hbcuen.png" 
                  alt="Farmer registering on mobile"
                  className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-xl">
                  01
                </div>
              </div>
              <div>
                <div className="inline-block bg-green-50 text-green-700 text-sm font-semibold rounded-full px-4 py-2 mb-4">
                  Step 1
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-800">Register Your Account</h3>
                <p className="text-lg text-gray-600 mb-6">
                  Create your free account as a farmer or buyer in under 2 minutes. Provide basic details and get instant verification through our secure KYC process.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">Simple registration form with minimal details required</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">Aadhaar-based verification for security</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">Complete profile setup with farm or business details</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 2 - List Your Products */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="inline-block bg-orange-50 text-orange-700 text-sm font-semibold rounded-full px-4 py-2 mb-4">
                  Step 2
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-800">List Your Products</h3>
                <p className="text-lg text-gray-600 mb-6">
                  Farmers can easily list their produce with photos, quantities, and prices. Our smart system helps you set competitive prices based on current market rates.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">Upload product photos with quality descriptions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">AI-powered price recommendations for best returns</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">Bulk listing options for multiple products</span>
                  </li>
                </ul>
              </div>
              <div className="relative order-1 lg:order-2">
                <img 
                  src="https://pub-141831e61e69445289222976a15b6fb3.r2.dev/Image_to_url_V2/Screenshot-2026-02-14-083046-imagetourl.cloud-1771039648738-wy1j8m.png" 
                  alt="Fresh produce on mobile app"
                  className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-xl">
                  02
                </div>
              </div>
            </div>

            {/* Step 3 - Connect & Negotiate */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <img 
                  src="https://image2url.com/r2/default/images/1771040180759-ef657bd1-8b84-43f1-92a2-8ca66af59f75.png" 
                  alt="Farmer and buyer negotiating"
                  className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-gradient-to-br from-green-700 to-green-800 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-xl">
                  03
                </div>
              </div>
              <div>
                <div className="inline-block bg-green-50 text-green-700 text-sm font-semibold rounded-full px-4 py-2 mb-4">
                  Step 3
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-800">Connect & Negotiate</h3>
                <p className="text-lg text-gray-600 mb-6">
                  Buyers browse products and connect directly with farmers. Use our built-in chat and negotiation tools to finalize the best deal for both parties.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">Real-time messaging with translated support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">Smart negotiation tools for fair pricing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">Video call option for product inspection</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 4 - Complete Transaction */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="inline-block bg-orange-50 text-orange-700 text-sm font-semibold rounded-full px-4 py-2 mb-4">
                  Step 4
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-800">Complete Transaction</h3>
                <p className="text-lg text-gray-600 mb-6">
                  Once agreed, complete the transaction through our secure payment gateway. Get delivery in real-time and receive instant payment confirmation.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">Multiple payment options for protection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">Real-time delivery tracking with GPS</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">Instant payment release after delivery confirmation</span>
                  </li>
                </ul>
              </div>
              <div className="relative order-1 lg:order-2">
                <img 
                  src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=600&h=400&fit=crop" 
                  alt="Farmer with delivery truck"
                  className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-xl">
                  04
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Farmers Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-green-50 text-green-700 text-sm font-semibold rounded-full px-6 py-2.5 mb-4">
              <FaTractor className="mr-2" />
              <span>Meet Our Trusted Farmers</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Featured Farmers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Connect with experienced farmers from Andhra Pradesh and Telangana
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {farmerLoading ? (
              <div className="col-span-full flex justify-center py-12">
                <Loader />
              </div>
            ) : farmers.length > 0 ? (
              farmers.slice(0, 4).map((farmer) => (
                <FarmerCard key={farmer._id} farmer={farmer} />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <FaTractor className="text-6xl text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-700 mb-2">
                  Farmers Coming Soon
                </h3>
                <p className="text-gray-500">
                  We're onboarding local farmers to serve you better
                </p>
              </div>
            )}
          </div>

          <div className="text-center">
            <Link
              to="/farmers"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              <FaUsers className="mr-2" />
              View All Farmers
              <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-2">Featured Products</h2>
              <p className="text-gray-600">Fresh picks from our local farmers</p>
            </div>
            <Link
              to="/products"
              className="text-green-600 hover:text-green-700 font-semibold text-lg flex items-center gap-2"
            >
              View All
              <FaArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {productLoading ? (
              <div className="col-span-full flex justify-center py-12">
                <Loader />
              </div>
            ) : products.length > 0 ? (
              products.slice(0, 4).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <FaShoppingBasket className="text-6xl text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-700 mb-2">
                  Products Coming Soon
                </h3>
                <p className="text-gray-500">
                  Our farmers are preparing fresh produce for you
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Our Success Stories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Our Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories from farmers and customers
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl shadow-xl p-8 md:p-12">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {testimonials[currentTestimonial].name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-gray-800">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-green-600 font-medium">
                    {testimonials[currentTestimonial].role}
                  </p>
                  <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
                    <FaMapMarkerAlt className="text-xs" />
                    {testimonials[currentTestimonial].location}
                  </p>
                </div>
                <div className="flex gap-1">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-lg" />
                  ))}
                </div>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed italic">
                "{testimonials[currentTestimonial].content}"
              </p>
            </div>
            
            <div className="flex justify-center mt-8 gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'bg-green-600 w-8' : 'bg-gray-300 w-2'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Empower Your Farming Business Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-white to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center bg-green-50 text-green-700 text-sm font-semibold rounded-full px-4 py-2 mb-6 border border-green-200">
                <FaTractor className="mr-2" />
                <span>For Farmers</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                Empower Your Farming Business
              </h2>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Join thousands of farmers who have increased their income by eliminating middlemen and connecting directly with buyers.
              </p>

              <div className="space-y-6 mb-8">
                {/* Better Prices */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Better Prices</h3>
                    <p className="text-gray-600">
                      Maximize your prices by selling directly to buyers without middlemen commission.
                    </p>
                  </div>
                </div>

                {/* Instant Payments */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Instant Payments</h3>
                    <p className="text-gray-600">
                      Receive payments immediately after delivery confirmation through secure gateway.
                    </p>
                  </div>
                </div>

                {/* Market Intelligence */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Market Intelligence</h3>
                    <p className="text-gray-600">
                      Access real-time market prices and demand forecasts to make informed decisions.
                    </p>
                  </div>
                </div>

                {/* Logistics Support */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaTruck className="text-green-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Logistics Support</h3>
                    <p className="text-gray-600">
                      Integrated cold storage and transportation network for hassle-free delivery.
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Register as Farmer
                <FaArrowRight className="ml-2" />
              </Link>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://pub-141831e61e69445289222976a15b6fb3.r2.dev/Image_to_url_V2/Screenshot-2026-02-14-082941-imagetourl.cloud-1771039593612-5ns9n5.png" 
                  alt="Happy farmer with smartphone in field"
                  className="w-full h-[600px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-green-200 rounded-full blur-2xl opacity-50"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-emerald-200 rounded-full blur-2xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Source Quality Produce Directly Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://pub-141831e61e69445289222976a15b6fb3.r2.dev/Image_to_url_V2/Screenshot-2026-02-14-082956-imagetourl.cloud-1771039618018-d7lsjo.png" 
                  alt="Buyer selecting fresh produce at market"
                  className="w-full h-[600px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-200 rounded-full blur-2xl opacity-50"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-yellow-200 rounded-full blur-2xl opacity-50"></div>
            </div>

            {/* Right Content */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center bg-orange-50 text-orange-700 text-sm font-semibold rounded-full px-4 py-2 mb-6 border border-orange-200">
                <FaShoppingBasket className="mr-2" />
                <span>For Buyers</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                Source Quality Produce Directly
              </h2>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Connect with verified farmers and get fresh, quality produce at competitive prices with complete transparency.
              </p>

              <div className="space-y-6 mb-8">
                {/* Quality Assured */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Quality Assured</h3>
                    <p className="text-gray-600">
                      Every product is verified and graded. Get lab-tested reports and quality certificates.
                    </p>
                  </div>
                </div>

                {/* Competitive Pricing */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Competitive Pricing</h3>
                    <p className="text-gray-600">
                      Save up to 30% compared to wholesale markets by buying directly from farmers.
                    </p>
                  </div>
                </div>

                {/* Farm Fresh */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaLeaf className="text-orange-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Farm Fresh</h3>
                    <p className="text-gray-600">
                      Get produce directly from farms within 24-48 hours ensuring maximum freshness.
                    </p>
                  </div>
                </div>

                {/* Consistent Supply */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Consistent Supply</h3>
                    <p className="text-gray-600">
                      Build long-term relationships with farmers for reliable and consistent supply.
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Register as Buyer
                <FaArrowRight className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-white/90 backdrop-blur-sm text-green-700 text-sm font-semibold rounded-full px-6 py-2.5 mb-4 shadow-md">
              <FaQuestionCircle className="mr-2" />
              <span>Got Questions? We've Got Answers</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to know about KisanMithra
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-green-50 transition-colors duration-200"
                >
                  <h3 className="text-lg font-bold text-gray-800 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    {openFaqIndex === index ? (
                      <FaChevronUp className="text-green-600" />
                    ) : (
                      <FaChevronDown className="text-green-600" />
                    )}
                  </div>
                </button>
                
                {openFaqIndex === index && (
                  <div className="px-8 pb-6 pt-2">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Still have questions?</p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Contact Us
              <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center transform hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center mb-3">
                  <stat.icon className="text-4xl opacity-90" />
                </div>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-green-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-black"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience Fresh?
          </h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto text-green-50">
            Join thousands of satisfied customers enjoying farm-fresh produce delivered to their doorstep
          </p>
          
          <Link
            to="/register"
            className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-green-600 bg-white rounded-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300"
          >
            <FaSeedling className="mr-2" />
            Get Started Today
            <FaArrowRight className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
