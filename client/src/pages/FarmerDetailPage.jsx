"use client";

import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getFarmerProfile,
  clearFarmerProfile,
} from "../redux/slices/farmerSlice";
import { getProducts } from "../redux/slices/productSlice";
import { sendMessage } from "../redux/slices/messageSlice";
import { saveFarmer, unsaveFarmer } from "../redux/slices/savedFarmersSlice";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import {
  FaLeaf,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaCalendarAlt,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaArrowLeft,
  FaComment,
  FaHeart,
  FaRegHeart,
  FaTractor,
  FaSeedling,
  FaAward,
  FaCertificate,
} from "react-icons/fa";

const FarmerDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showMessageForm, setShowMessageForm] = useState(false);
  const [message, setMessage] = useState("");

  const { farmerProfile, loading } = useSelector((state) => state.farmers);
  const { products, loading: productsLoading } = useSelector(
    (state) => state.products
  );
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { farmers: savedFarmers } = useSelector((state) => state.savedFarmers);
  
  const isSaved = savedFarmers.some(sf => sf.farmer._id === id);

  useEffect(() => {
    dispatch(getFarmerProfile(id));
    dispatch(getProducts({ farmer: id }));

    return () => {
      dispatch(clearFarmerProfile());
    };
  }, [dispatch, id]);

  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (!message.trim()) {
      return;
    }

    dispatch(
      sendMessage({
        receiver: id,
        content: message,
      })
    );

    setMessage("");
    setShowMessageForm(false);
  };

  const handleSaveFarmer = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    
    if (user.role !== "consumer") {
      alert("Only consumers can save farmers");
      return;
    }
    
    if (isSaved) {
      dispatch(unsaveFarmer(id));
    } else {
      dispatch(saveFarmer(id));
    }
  };

  if (loading || productsLoading) {
    return <Loader />;
  }

  if (!farmerProfile) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div
          className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
          role="alert"
        >
          <span className="block sm:inline">Farmer not found</span>
        </div>
        <Link
          to="/farmers"
          className="mt-4 inline-block text-green-500 hover:text-green-700"
        >
          Back to Farmers
        </Link>
      </div>
    );
  }

  const { farmer, profile } = farmerProfile;

  // Get farmer's products for this farmer
  const farmerProducts = products.filter(p => p.farmer === id || p.farmer === farmer._id);

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to="/farmers"
        className="flex items-center text-green-500 hover:text-green-700 mb-6"
      >
        <FaArrowLeft className="mr-2" />
        Back to Farmers
      </Link>

      <div className="glass p-6 rounded-xl mb-8">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/4 flex flex-col items-center">
            <div className="w-40 h-40 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-xl mb-4">
              {farmerProfile.image ? (
                <img 
                  src={farmerProfile.image} 
                  alt={farmerProfile.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <FaLeaf className="text-white text-5xl" />
              )}
            </div>
            {farmerProfile.rating && (
              <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-full">
                <span className="text-yellow-500 text-xl">★</span>
                <span className="font-bold text-gray-800">{farmerProfile.rating}</span>
                <span className="text-gray-600 text-sm">Rating</span>
              </div>
            )}
          </div>
          
          <div className="md:w-3/4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold mb-2 text-gray-800">
                  {farmerProfile.name}
                </h1>
                <div className="flex items-center gap-2 text-green-600 font-semibold text-lg">
                  <FaSeedling />
                  <span>{farmerProfile.specialization} Specialist</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center text-gray-700">
                <FaMapMarkerAlt className="text-green-500 mr-3 text-xl" />
                <div>
                  <div className="text-sm text-gray-500">Location</div>
                  <div className="font-semibold">{farmerProfile.farmLocation}</div>
                </div>
              </div>
              
              <div className="flex items-center text-gray-700">
                <FaTractor className="text-green-500 mr-3 text-xl" />
                <div>
                  <div className="text-sm text-gray-500">Farm Size</div>
                  <div className="font-semibold">{farmerProfile.farmSize} Acres</div>
                </div>
              </div>
              
              <div className="flex items-center text-gray-700">
                <FaCalendarAlt className="text-green-500 mr-3 text-xl" />
                <div>
                  <div className="text-sm text-gray-500">Experience</div>
                  <div className="font-semibold">{farmerProfile.experience} Years</div>
                </div>
              </div>
              
              <div className="flex items-center text-gray-700">
                <FaLeaf className="text-green-500 mr-3 text-xl" />
                <div>
                  <div className="text-sm text-gray-500">Total Products</div>
                  <div className="font-semibold">{farmerProfile.totalProducts || farmerProducts.length} Products</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center text-gray-600 mb-4 gap-4">
              {farmerProfile.phone && (
                <div className="flex items-center">
                  <FaPhone className="text-green-500 mr-2" />
                  <span>{farmerProfile.phone}</span>
                </div>
              )}
              <div className="flex items-center">
                <FaEnvelope className="text-green-500 mr-2" />
                <span>{farmerProfile.email}</span>
              </div>
            </div>

            {farmerProfile.bio && (
              <div className="bg-green-50 p-4 rounded-lg mb-4">
                <h3 className="font-semibold text-gray-800 mb-2">About the Farmer</h3>
                <p className="text-gray-700 leading-relaxed">{farmerProfile.bio}</p>
              </div>
            )}

            {isAuthenticated && user?.role !== "farmer" && (
              <div className="flex gap-4 mt-6">
                <button
                  onClick={handleSaveFarmer}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all shadow-md ${
                    isSaved
                      ? "bg-red-500 hover:bg-red-600 text-white"
                      : "bg-green-500 hover:bg-green-600 text-white"
                  }`}
                  title={isSaved ? "Unsave farmer" : "Save farmer"}
                >
                  {isSaved ? <FaHeart /> : <FaRegHeart />}
                  <span>{isSaved ? "Saved" : "Save Farmer"}</span>
                </button>
                
                {showMessageForm ? (
                  <form onSubmit={handleSendMessage} className="flex-1">
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="form-input mb-2 w-full"
                      placeholder="Write your message here..."
                      rows="3"
                      required
                    ></textarea>
                    <div className="flex space-x-2">
                      <button type="submit" className="btn btn-primary">
                        Send Message
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowMessageForm(false)}
                        className="btn btn-outline"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <button
                    onClick={() => setShowMessageForm(true)}
                    className="flex items-center space-x-2 px-6 py-3 bg-white border-2 border-green-500 text-green-600 hover:bg-green-50 rounded-lg font-semibold transition-all shadow-md"
                  >
                    <FaComment />
                    <span>Message Farmer</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Farming Details Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass p-6 rounded-xl">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <FaSeedling className="text-green-600 text-2xl" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Primary Crop</h3>
              <p className="text-gray-600">Main Specialization</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-green-600">{farmerProfile.specialization}</p>
          <p className="text-sm text-gray-500 mt-2">Grown on {farmerProfile.farmSize} acres of land</p>
        </div>

        <div className="glass p-6 rounded-xl">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <FaTractor className="text-blue-600 text-2xl" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Farm Size</h3>
              <p className="text-gray-600">Total Land Area</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-blue-600">{farmerProfile.farmSize} Acres</p>
          <p className="text-sm text-gray-500 mt-2">Cultivated farmland</p>
        </div>

        <div className="glass p-6 rounded-xl">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
              <FaAward className="text-purple-600 text-2xl" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Experience</h3>
              <p className="text-gray-600">Years in Farming</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-purple-600">{farmerProfile.experience} Years</p>
          <p className="text-sm text-gray-500 mt-2">Professional farming experience</p>
        </div>
      </div>

      {profile && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {profile.farmingPractices && profile.farmingPractices.length > 0 && (
            <div className="glass p-6 rounded-xl">
              <h2 className="text-xl font-semibold mb-4">Farming Practices</h2>
              <ul className="space-y-2">
                {profile.farmingPractices.map((practice, index) => (
                  <li key={index} className="flex items-start">
                    <FaLeaf className="text-green-500 mt-1 mr-2" />
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {profile.businessHours && (
            <div className="glass p-6 rounded-xl">
              <h2 className="text-xl font-semibold mb-4">Business Hours</h2>
              <div className="space-y-2">
                {Object.entries(profile.businessHours).map(
                  ([day, hours]) =>
                    hours.open &&
                    hours.close && (
                      <div key={day} className="flex justify-between">
                        <span className="capitalize">{day}:</span>
                        <span>
                          {hours.open} - {hours.close}
                        </span>
                      </div>
                    )
                )}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Available Products</h2>
          <div className="bg-green-100 px-4 py-2 rounded-full">
            <span className="text-green-700 font-semibold">{farmerProducts.length} Products</span>
          </div>
        </div>

        {farmerProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {farmerProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 glass rounded-xl">
            <FaLeaf className="text-green-500 text-5xl mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-2 text-gray-800">
              No Products Available
            </h3>
            <p className="text-gray-600">
              This farmer doesn't have any products listed at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmerDetailPage;
