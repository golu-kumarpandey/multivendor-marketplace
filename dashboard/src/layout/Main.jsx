import SideBar from "../layout/Sidebar";
import Header from "../layout/Header";
import { Outlet } from "react-router-dom";
import { useState } from "react";
const Main = () => {
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <div className="flex gap-2 h-screen ">
      <SideBar
        showSidebar={showSidebar}
        setShowSidebar={setShowSidebar}
      />
      <div className="flex-2 flex flex-col gap-2 overflow-y-auto scrollbar-none ">
        <Header setShowSidebar={setShowSidebar} />
        <Outlet />
      </div>
    </div>
  );
};

export default Main;
