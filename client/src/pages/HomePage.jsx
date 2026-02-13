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
  FaHeart,
  FaAward,
  FaMapMarkerAlt,
  FaStar,
  FaCheckCircle,
  FaArrowRight,
  FaSeedling,
  FaShieldAlt,
  FaTruck
} from "react-icons/fa";

const HomePage = () => {
  const dispatch = useDispatch();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const { products, loading: productLoading } = useSelector(
    (state) => state.products
  );
  const { farmers, loading: farmerLoading } = useSelector(
    (state) => state.farmers
  );
  const { categories, loading: categoryLoading } = useSelector(
    (state) => state.categories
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

  useEffect(() => {
    dispatch(getProducts({ limit: 8 }));
    dispatch(getAllFarmers());
    dispatch(getCategories());
  }, [dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="overflow-hidden">
      {/* Hero Section - Modern & Professional */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-green-50">
        {/* Animated 3D Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-green-200/30 to-emerald-300/30 rounded-full blur-3xl animate-float-3d"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-emerald-200/30 to-teal-300/30 rounded-full blur-3xl animate-float-3d animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-teal-200/20 to-green-300/20 rounded-full blur-3xl animate-pulse-3d"></div>
        </div>
        
        {/* Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#10b981 1px, transparent 1px), linear-gradient(90deg, #10b981 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-20">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center bg-white/80 backdrop-blur-sm text-green-700 text-sm font-semibold rounded-full px-6 py-2.5 mb-8 shadow-lg border border-green-100">
              <FaSeedling className="mr-2 text-green-600" />
              <span>Connecting Farmers & Consumers Since 2024</span>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Farm Fresh Produce
              </span>
              <br />
              <span className="text-gray-800">Delivered to Your Door</span>
            </h1>
            
            {/* Subheading */}
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Connect directly with local farmers for the freshest organic produce. 
              Support sustainable agriculture while enjoying quality food at fair prices.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
              <Link
                to="/products"
                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                <FaShoppingBasket className="mr-2" />
                Browse Products
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/farmers"
                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-green-700 bg-white border-2 border-green-200 rounded-xl shadow-lg hover:shadow-xl hover:border-green-300 hover:bg-green-50 transform hover:-translate-y-1 transition-all duration-300"
              >
                <FaUsers className="mr-2" />
                Meet Our Farmers
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-gray-600">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-green-600" />
                <span className="font-medium">100% Organic</span>
              </div>
              <div className="flex items-center gap-2">
                <FaTruck className="text-green-600" />
                <span className="font-medium">Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <FaShieldAlt className="text-green-600" />
                <span className="font-medium">Quality Assured</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How KisanMithra Works Section */}
      <section className="py-20 bg-gradient-to-b from-white to-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              How KisanMithra Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started in just 4 simple steps and start trading within minutes
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-16">
            {/* Step 1 - Register Your Account */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="order-2 lg:order-1">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop" 
                    alt="Farmer registering on mobile"
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  Step 1
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">
                  Register Your Account
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Create your free account as a farmer or buyer in under 2 minutes. 
                  Provide basic details and get instant verification through our secure 
                  KYC process.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Simple registration form with minimal details required</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Aadhaar-based verification for security</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Complete profile setup with farm or business details</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 text-white rounded-full text-2xl font-bold shadow-lg">
                    01
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 - List Your Products */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="order-1">
                <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  Step 2
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">
                  List Your Products
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Farmers can easily list their produce with photos, quantities, and 
                  prices. Our smart system helps you set competitive prices based on 
                  current market rates.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-orange-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Upload product photos with quality descriptions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-orange-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">AI-powered price recommendations for best returns</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-orange-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Bulk listing options for multiple products</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 text-white rounded-full text-2xl font-bold shadow-lg">
                    02
                  </div>
                </div>
              </div>
              <div className="order-2">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop" 
                    alt="Fresh vegetables on mobile app"
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Step 3 - Connect & Negotiate */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="order-2 lg:order-1">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&h=400&fit=crop" 
                    alt="Farmers negotiating"
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  Step 3
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">
                  Connect & Negotiate
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Buyers browse products and connect directly with farmers. Use our 
                  built-in chat and negotiation tools to finalize the best deal for both 
                  parties.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Real-time messaging with translation support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Smart negotiation tools for fair pricing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Video call option for product inspection</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 text-white rounded-full text-2xl font-bold shadow-lg">
                    03
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 - Complete Transaction */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="order-1">
                <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  Step 4
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">
                  Complete Transaction
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Once agreed, complete the transaction through our secure payment 
                  gateway. Track delivery in real-time and receive instant payment 
                  confirmation.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-orange-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Multi-payment options for protection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-orange-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Real-time delivery tracking with GPS</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-orange-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Instant payment release after delivery confirmation</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 text-white rounded-full text-2xl font-bold shadow-lg">
                    04
                  </div>
                </div>
              </div>
              <div className="order-2">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-transform duration-300">
                  <img 
                    src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=600&h=400&fit=crop" 
                    alt="Farmer with delivery truck"
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-16">
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              <FaSeedling className="mr-2" />
              Start Your Journey Today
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

      {/* Features Section */}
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

      {/* Farmer Stories */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Meet Our Farmers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories of transformation and success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {farmerLoading ? (
              <div className="col-span-full flex justify-center py-12">
                <Loader />
              </div>
            ) : farmers.length > 0 ? (
              farmers.slice(0, 3).map((farmer) => (
                <FarmerCard key={farmer._id} farmer={farmer} />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <FaTractor className="text-6xl text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-700 mb-2">
                  Farmers Joining Soon
                </h3>
                <p className="text-gray-500">
                  We're onboarding amazing farmers to serve you
                </p>
              </div>
            )}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/farmers"
              className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300"
            >
              <FaUsers />
              View All Farmers
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              What Our Community Says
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
