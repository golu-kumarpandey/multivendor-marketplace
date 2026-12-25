import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { adminLogin, clearMessage } from "../../store/reducer/authReducer";
import { useSelector } from "react-redux";
import { BeatLoader } from "react-spinners";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Logo from "../../components/Logo";

const AdminLogin = () => {
  const dispatch = useDispatch();
  const { loading, errorMessage, successMessage } = useSelector(
    (state) => state.auth,
  );
  const navigate = useNavigate();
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
    dispatch(adminLogin(formData));
  };

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage);
      dispatch(clearMessage());
    }
    if (successMessage) {
      toast.success(successMessage);
      dispatch(clearMessage());
      navigate("/admin/dashboard");
    }
  }, [errorMessage, successMessage, dispatch, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#C7C9F5] px-4">
      {/* Card */}
      <div className="w-full max-w-85 bg-[#7B7FE8] rounded-xl p-6 shadow-lg">
        {/* Heading */}
        <Logo />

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
            className="w-full bg-[#1E1E2F] text-white text-[12px] font-medium py-2 rounded-md hover:bg-[#2A2A40] transition mt-2"
            disabled={loading}
          >
            {loading ? <BeatLoader color="#fff" /> : "Sign in"}
          </button>

          {/* Footer */}
          <p className="text-center text-[10px] text-white pt-2">
            Don't have you an account ?
            <Link
              to="/register"
              className="text-[#4FC3F7] font-medium hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
