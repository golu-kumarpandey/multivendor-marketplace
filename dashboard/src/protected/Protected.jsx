import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Suspense } from "react";
import {
  getSellerStatusPath,
  normalizeSellerStatus,
} from "../config/accessControl";

const Protected = ({ children, allowedRole, status, visibility }) => {
  const { role, userInfo, loading } = useSelector((state) => state.auth);

  if (!role) {
    return (
      <Navigate
        to={allowedRole === "admin" ? "/admin/login" : "/login"}
        replace
      />
    );
  }

  if (loading) {
    return null;
  }

  if (!userInfo) {
    return <Navigate to="/unauthorised" replace />;
  }

  if (userInfo.role !== allowedRole) {
    return <Navigate to="/unauthorised" replace />;
  }

  const sellerStatus = normalizeSellerStatus(userInfo.status);
  const allowedStatuses = visibility?.map(normalizeSellerStatus);

  // Visibility is checked before sending a seller to an account status page.
  if (allowedStatuses && allowedStatuses.includes(sellerStatus)) {
    return <Suspense fallback={null}>{children}</Suspense>;
  }

  if (!status || normalizeSellerStatus(status) === sellerStatus) {
    return <Suspense fallback={null}>{children}</Suspense>;
  }

  if (allowedRole === "seller") {
    return <Navigate to={getSellerStatusPath(sellerStatus)} replace />;
  }

  return <Navigate to="/unauthorised" replace />;
};

export default Protected;
