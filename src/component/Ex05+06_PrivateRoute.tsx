import React from "react";
import { Navigate,Outlet } from "react-router-dom";


const PrivateRoute: React.FC = () => {
    const user = localStorage.getItem('user');
    const isAuthenticated = !!user;
    return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;