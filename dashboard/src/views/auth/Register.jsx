import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaFacebook, FaGoogle } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import {
  adminRegister,
  sellerRegister,
  clearMessage,
} from "../../store/reducer/authReducer";
import { BeatLoader } from "react-spinners";

import toast from "react-hot-toast";

const Register = () => {
  const { loading, successMessage, errorMessage } = useSelector(
    (state) => state.auth,
  );
  console.log(loading, successMessage, errorMessage);
  const dispatch = useDispatch();
  const navigation = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "seller",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { role, ...registrationDetails } = formData;
    dispatch(
      role === "admin"
        ? adminRegister(registrationDetails)
        : sellerRegister(registrationDetails),
    );
  };

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage);
      dispatch(clearMessage());
      navigation(formData.role === "admin" ? "/admin/login" : "/login");
    }
    if (errorMessage) {
      toast.error(errorMessage);
      dispatch(clearMessage());
    }
  }, [dispatch, errorMessage, formData.role, navigation, successMessage]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#C7C9F5] px-4">
      {/* Card */}
      <div className="w-full max-w-85 bg-[#7B7FE8] rounded-xl p-6 shadow-lg">
        {/* Heading */}
        <h1 className="text-white text-[15px] text-center font-bold mb-1">
          Welcome to Ecommerce
        </h1>
        <p className="text-[#E0E1FF] text-center text-[11px] mb-4">
          Please register your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-3 mb-2">
          {/* Name */}
          <div>
            <label className="block text-white text-[11px] font-medium mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full bg-[#8B8FEF] border border-[#A0A3F0] text-white text-[11px] placeholder-[#D5D6FF] rounded-md px-3 py-2 outline-none focus:border-white transition"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-white text-[11px] font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full bg-[#8B8FEF] border border-[#A0A3F0] text-white text-[11px] placeholder-[#D5D6FF] rounded-md px-3 py-2 outline-none focus:border-white transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-white text-[11px] font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full bg-[#8B8FEF] border border-[#A0A3F0] text-white text-[11px] placeholder-[#D5D6FF] rounded-md px-3 py-2 outline-none focus:border-white transition"
            />
          </div>

          {/* Account type */}
          <div>
            <label className="block text-white text-[11px] font-medium mb-1">
              Register as
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full bg-[#8B8FEF] border border-[#A0A3F0] text-white text-[11px] rounded-md px-3 py-2 outline-none focus:border-white transition"
            >
              <option value="seller" className="text-black">
                Seller
              </option>
              <option value="admin" className="text-black">
                Admin
              </option>
            </select>
          </div>

          {/* Checkbox */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              className="w-3 h-3 accent-white cursor-pointer"
            />
            <label className="text-white text-[10px] cursor-pointer">
              I agree to privacy policy & terms
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1E1E2F] text-white text-[12px] font-medium py-2 rounded-md hover:bg-[#2A2A40] transition mt-2 disabled:opacity-60"
          >
            {loading ? <BeatLoader color="#fff" size={8} /> : "sign up"}
          </button>

          {/* Footer */}
          <p className="text-center text-[10px] text-white pt-2">
            Already Have an account ?{" "}
            <Link
              to="/login"
              className="text-[#4FC3F7] font-medium hover:underline"
            >
              Sign In
            </Link>
          </p>
        </form>

        <div className="flex row items-center mb-3">
          <div className="w-[45%] h-0.5 bg-gray-700"></div>
          <div className="w-[10%] text-blue-200 text-center text-sm">OR</div>
          <div className="w-[45%] h-0.5 bg-gray-700"></div>
        </div>

        <div className="flex row justify-center items-center gap-2">
          <div className="w-34 h-8 bg-red-300 rounded-md flex justify-center items-center cursor-pointer">
            <FaGoogle color="#fff" />
          </div>
          <div className="w-34 h-8 bg-blue-300 rounded-md flex justify-center items-center cursor-pointer">
            <FaFacebook color="#fff" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
