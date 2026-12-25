import { MdMenu } from "react-icons/md";
import SearchInput from "../components/SearchInput";
import Profile from "../components/Profile";
import { useSelector } from "react-redux";
function Header({ setShowSidebar }) {
  const { role, userInfo } = useSelector((state) => state.auth);
  return (
    <div className="h-16 px-2 flex justify-between items-center bg-[#b1b1e0]">
      <button
        className="bg-blue-400 text-white rounded-sm shadow-sm sm:hidden py-2 px-3 "
        onClick={() => setShowSidebar((prev) => !prev)}
      >
        <MdMenu color="#fff" />
      </button>
      <div className="hidden sm:block ">
        <SearchInput />
      </div>
      <div className="flex gap-1 justify-center items-center">
        <div className="flex flex-col ">
          <h1 className="text-black font-bold">{userInfo?.name || "User"}</h1>
          <span className="font-normal text-black ">{role}</span>
        </div>
        <div className="flex justify-center items-center">
          <Profile />
        </div>
      </div>
    </div>
  );
}
export default Header;
