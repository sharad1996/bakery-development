

import { Navigate } from "react-router-dom";

export default function RoleRoute({ children, role }) {
  const userInfo = JSON.parse(localStorage.getItem("userinfo"));

 // if (!userInfo) return <Navigate to="/login" />;

  return userInfo.role === role ? children : <Navigate to={`/login`} />;
}