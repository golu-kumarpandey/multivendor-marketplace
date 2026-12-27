import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserInfo } from "./store/reducer/authReducer";

import Main from "./layout/Main";
import Home from "./views/pages/Home";
import AdminDashboard from "./views/admin/AdminDashboard";
import AdminLogin from "./views/auth/adminLogin";
import Orders from "./views/admin/Orders";
import Categories from "./views/admin/Categories";
import Sellers from "./views/admin/Sellers";
import PaymentRequest from "./views/admin/PaymentRequest";
import DeactiveSeller from "./views/admin/DeactivateSeller";
import SellerDetails from "./views/admin/SellerDetails";
import LiveChat from "./views/admin/LiveChat";
import SellerRequest from "./views/admin/sellerRequest";
import OrderDetailsPage from "./views/admin/OrderDetailsPage";
import SellerDashboard from "./views/seller/sellerDashboard";
import AddProduct from "./views/seller/AddProduct";
import AllProduct from "./views/seller/AllProduct";
import DiscountProduct from "./views/seller/DiscountProduct";
import Order from "./views/seller/Order";
import Payment from "./views/seller/Payment";
import ChatCustomer from "./views/seller/chatCustomer";
import ChatSupport from "./views/seller/ChatSupport";
import SellerProfile from "./views/seller/SellerProfile";
import EditProduct from "./views/seller/EditProduct";
import AccountPending from "./views/seller/AccountPending";
import AccountDeactive from "./views/seller/AccountDeactive";
import Register from "./views/auth/Register";
import Login from "./views/auth/Login";
import Protected from "./protected/Protected";
import UnAuthrised from "./views/pages/UnAuthrised";

function AuthInitializer() {
  const dispatch = useDispatch();
  const { token, role, userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && role && !userInfo) {
      dispatch(getUserInfo());
    }
  }, [dispatch, role, token, userInfo]);

  return null;
}

// Logged-in users should never see either login form again.
function App() {
  return (
    <BrowserRouter>
      <AuthInitializer />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/unauthorised" element={<UnAuthrised />} />

        <Route
          path="/admin/dashboard"
          element={
            <Protected allowedRole="admin">
              <Main />
            </Protected>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="order" element={<Orders />} />
          <Route path="category" element={<Categories />} />
          <Route path="seller" element={<Sellers />} />
          <Route path="payment-request" element={<PaymentRequest />} />
          <Route path="deactive-seller" element={<DeactiveSeller />} />
          <Route path="seller-request" element={<SellerRequest />} />
          <Route path="seller-detail/:sellerId" element={<SellerDetails />} />
          <Route path="live-chat" element={<LiveChat />} />
          <Route path="order-details" element={<OrderDetailsPage />} />
        </Route>

        <Route
          path="/seller/dashboard"
          element={
            <Protected allowedRole="seller">
              <Main />
            </Protected>
          }
        >
          <Route
            index
            element={
              <Protected allowedRole="seller" status="active">
                <SellerDashboard />
              </Protected>
            }
          />
          <Route
            path="add-product"
            element={
              <Protected allowedRole="seller" status="active">
                <AddProduct />
              </Protected>
            }
          />
          <Route
            path="all-product"
            element={
              <Protected allowedRole="seller" status="active">
                <AllProduct />
              </Protected>
            }
          />
          <Route
            path="discount-product"
            element={
              <Protected allowedRole="seller" status="active">
                <DiscountProduct />
              </Protected>
            }
          />
          <Route
            path="orders"
            element={
              <Protected allowedRole="seller" status="active">
                <Order />
              </Protected>
            }
          />
          <Route
            path="payments"
            element={
              <Protected allowedRole="seller" status="active">
                <Payment />
              </Protected>
            }
          />
          <Route
            path="chat-customer"
            element={
              <Protected allowedRole="seller" status="active">
                <ChatCustomer />
              </Protected>
            }
          />
          <Route
            path="chat-support"
            element={
              <Protected
                allowedRole="seller"
                visibility={["active", "pending", "deactive"]}
              >
                <ChatSupport />
              </Protected>
            }
          />
          <Route path="seller-profile" element={<SellerProfile />} />
          <Route
            path="edit-product/:productId"
            element={
              <Protected allowedRole="seller" status="active">
                <EditProduct />
              </Protected>
            }
          />
          <Route
            path="account-pending"
            element={
              <Protected allowedRole="seller" visibility={["pending"]}>
                <AccountPending />
              </Protected>
            }
          />
          <Route
            path="account-deactive"
            element={
              <Protected allowedRole="seller" visibility={["deactive"]}>
                <AccountDeactive />
              </Protected>
            }
          />
        </Route>

        <Route path="*" element={<UnAuthrised />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
