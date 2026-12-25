import { AiOutlineDashboard, AiOutlineShoppingCart } from "react-icons/ai";
import { BiCategory } from "react-icons/bi";
import { FaBox, FaPlus, FaMoneyBillWave } from "react-icons/fa6";
import {
  MdOutlinePayment,
  MdDiscount,
  MdChat,
  MdSupportAgent,
  MdBlock,
  MdOutlinePendingActions,
} from "react-icons/md";

import { BsBoxSeamFill } from "react-icons/bs";
import { PiChatsCircleFill } from "react-icons/pi";
import { FaStore } from "react-icons/fa";
import { FiUser } from "react-icons/fi";

const navList = [
  {
    id: 1,
    text: "Dashboard",
    path: "/admin/dashboard",
    icon: <AiOutlineDashboard />,
    role: "admin",
  },
  {
    id: 2,
    text: "Orders",
    path: "/admin/dashboard/order",
    icon: <AiOutlineShoppingCart />,
    role: "admin",
  },
  {
    id: 3,
    text: "Category",
    path: "/admin/dashboard/category",
    icon: <BiCategory />,
    role: "admin",
  },
  {
    id: 4,
    text: "Sellers",
    path: "/admin/dashboard/seller",
    icon: <FaStore />,
    role: "admin",
  },
  {
    id: 5,
    text: "Payment",
    path: "/admin/dashboard/payment-request",
    icon: <MdOutlinePayment />,
    role: "admin",
  },
  {
    id: 6,
    text: "Deactive Seller",
    path: "/admin/dashboard/deactive-seller",
    icon: <MdBlock />,
    role: "admin",
  },
  {
    id: 7,
    text: "Seller Request",
    path: "/admin/dashboard/seller-request",
    icon: <MdOutlinePendingActions />,
    role: "admin",
  },
  {
    id: 8,
    text: "Live Chat",
    path: "/admin/dashboard/live-chat",
    icon: <PiChatsCircleFill />,
    role: "admin",
  },

  {
    id: 9,
    text: "Dashboard",
    path: "/seller/dashboard",
    icon: <AiOutlineDashboard />,
    role: "seller",
    permission: "dashboard",
  },
  {
    id: 10,
    text: "Add Product",
    path: "/seller/dashboard/add-product",
    icon: <FaPlus />,
    role: "seller",
    permission: "addProduct",
  },
  {
    id: 11,
    text: "All Product",
    path: "/seller/dashboard/all-product",
    icon: <FaBox />,
    role: "seller",
    permission: "allProduct",
  },
  {
    id: 12,
    text: "Discount Product",
    path: "/seller/dashboard/discount-product",
    icon: <MdDiscount />,
    role: "seller",
    permission: "discountProduct",
  },
  {
    id: 13,
    text: "Orders",
    path: "/seller/dashboard/orders",
    icon: <BsBoxSeamFill />,
    role: "seller",
    permission: "orders",
  },
  {
    id: 14,
    text: "Payments",
    path: "/seller/dashboard/payments",
    icon: <FaMoneyBillWave />,
    role: "seller",
    permission: "payments",
  },
  {
    id: 15,
    text: "Chat-Customer",
    path: "/seller/dashboard/chat-customer",
    icon: <MdChat />,
    role: "seller",
    permission: "chatCustomer",
  },
  {
    id: 16,
    text: "Chat-Support",
    path: "/seller/dashboard/chat-support",
    icon: <MdSupportAgent />,
    role: "seller",
    permission: "chatSupport",
  },
  {
    id: 17,
    text: "Profile",
    path: "/seller/dashboard/seller-profile",
    icon: <FiUser />,
    role: "seller",
    permission: "profile",
  },
];

export default navList;
