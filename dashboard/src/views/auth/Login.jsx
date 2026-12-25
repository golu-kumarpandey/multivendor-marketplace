import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaFacebook, FaGoogle } from "react-icons/fa";
import { clearMessage, sellerLogin } from "../../store/reducer/authReducer";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { BeatLoader } from "react-spinners";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, successMessage, errorMessage } = useSelector(
    (state) => state.auth,
  );
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    console.log(formData);
    dispatch(sellerLogin(formData));
  };
  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage);
      dispatch(clearMessage());
      navigate("/seller/dashboard");
    }
    if (errorMessage) {
      toast.error(errorMessage);
      dispatch(clearMessage());
    }
  }, [dispatch, errorMessage, successMessage, navigate]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#C7C9F5] px-4">
      {/* Card */}
      <div className="w-full max-w-85 bg-[#7B7FE8] rounded-xl p-6 shadow-lg">
        {/* Heading */}
        <h1 className="text-white text-center text-[15px] font-bold mb-1">
          Welcome to Ecommerce
        </h1>
        <p className="text-[#E0E1FF] text-center text-[11px] mb-4">
          Please login your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-3 mb-2">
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

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1E1E2F] text-white text-[12px] font-medium py-2 rounded-md hover:bg-[#2A2A40] transition mt-2 disabled:opacity-60"
          >
            {loading ? <BeatLoader color="#fff" size={8} /> : "Login"}
          </button>

          {/* Footer */}
          <p className="text-center text-[10px] text-white pt-2">
            Don't have you an account ?{" "}
            <Link
              to="/register"
              className="text-[#4FC3F7] font-medium hover:underline"
            >
              Sign Up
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

export default Login;
