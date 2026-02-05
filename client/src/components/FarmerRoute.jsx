import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const FarmerRoute = ({ children }) => {
  const { user } = useSelector((state) => state.auth);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'farmer') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default FarmerRoute;
