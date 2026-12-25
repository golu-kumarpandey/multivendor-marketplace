import { useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";

const Home = () => {
  const { role } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  if (role === "seller") return navigate("/seller/dashboard");
  if (role === "admin") return navigate("/admin/dashboard");
  return navigate("/login");
};

export default Home;
