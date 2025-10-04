// src/components/RouteComponents.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import Login from '../pages/auth/login';
import { logoutUser } from '../actions/auth';

// ======================
// AdminRoute
// ======================
export const AdminRoute = ({ currentUser, dispatch, element }) => {
  const token = localStorage.getItem('token');

  if (!currentUser || currentUser.role !== 'admin' || !Login.isAuthenticated(token)) {
    return <Navigate to="/app/main" replace />;
  }

  return element;
};

// ======================
// UserRoute
// ======================
export const UserRoute = ({ dispatch, element }) => {
  if (!Login.isAuthenticated()) {
    dispatch(logoutUser());
    return <Navigate to="/login" replace />;
  }

  return element;
};

// ======================
// AuthRoute
// ======================
export const AuthRoute = ({ element, redirectTo = "/app" }) => {
  if (Login.isAuthenticated()) {
    return <Navigate to={redirectTo} replace />;
  }

  return element;
};
