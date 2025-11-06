// import React from "react"
// import { Navigate, useLocation } from "react-router-dom"

// const RequireAuth = ({ children }) => {
// 	const user = localStorage.getItem("userId")
// 	const location = useLocation()
// 	if (!user) {
// 		return <Navigate to="/login" state={{ path: location.pathname }} />
// 	}
// 	return children
// }
// export default RequireAuth
import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const RequireAuth = ({ children }) => {
  const token = localStorage.getItem("token"); // ✅ use token for auth check
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};


export default RequireAuth;