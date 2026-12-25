import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import getNav from "../navigation";
import { AiOutlineLogout } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { clearSession } from "../store/reducer/authReducer";

function Sidebar({ showSidebar, setShowSidebar }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { role, userInfo } = useSelector((state) => state.auth);
  const handleSidebar = (e) => {
    if (e.target === e.currentTarget) {
      setShowSidebar(false);
    }
  };

  const navList = getNav(role);
  const handleLogout = () => {
    dispatch(clearSession());
    navigate(role === "admin" ? "/admin/login" : "/login", { replace: true });
  };
  return (
    <div
      onClick={handleSidebar}
      className={`fixed sm:static sm:inset-0 ${showSidebar ? "inset-0" : "-left-full"} h-full w-full sm:w-[20%] bg-[#83839f]`}
    >
      <div className="flex flex-col gap-2 w-[60%] sm:w-full bg-[#a9abe8] py-3 h-full">
        <Logo />
        <ul className="flex flex-col gap-2">
          {navList.map((n, i) => (
            <li
              className={`py-2 px-3 ${n.path === pathname ? "text-white bg-blue-500" : "text-black"}`}
              key={i}
            >
              <Link
                to={`${n.path}`}
                onClick={() => setShowSidebar(false)}
                className="flex gap-2 items-center hover:pl-1 transition-all"
              >
                {n.icon}
                <span>{n.text}</span>
              </Link>
            </li>
          ))}
          <li className="py-2 px-3">
            <button
              onClick={handleLogout}
              className="flex gap-2 items-center hover:pl-1 transition-all cursor-pointer"
            >
              <AiOutlineLogout />
              <span>Logout</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;
