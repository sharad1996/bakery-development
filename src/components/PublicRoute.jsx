

import { Navigate } from "react-router-dom";

export default function PublicRoute({ children }) {
  const token = localStorage.getItem("token");


  if (token) {
    const user = JSON.parse(localStorage.getItem("userinfo"));
    return <Navigate to={`/${user.role}`} />;
  }

 
  return children;
}