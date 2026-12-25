import { useState } from "react";
import Profile from "../../components/Profile";
import Button from "../../components/Button";
import { BiMenu } from "react-icons/bi";
import SearchInput from "../../components/SearchInput";
const ChatCustomer = () => {
  const [show, setShow] = useState(true);

  return (
    <div className="relative py-2 px-3 bg-blue-600 rounded-sm  h-120 sm:h-full   flex flex-col gap-2">
      <div className=" flex gap-3 flex-1 ">
        <div
          className={`top-0 bottom-0 rounded-sm py-2 px-3 bg-slate-700 sm:flex-1  absolute sm:static lg:left-0 z-20  w-[60%] transition-all duration-100 ${show ? "left-0" : "-left-full"}`}
        >
          <h1 className="text-white font-semibold mb-2">Customer</h1>
          <div className="flex flex-col gap-2 justify-center">
            {[...Array(3)].map((n, i) => (
              <div
                className={`rounded-sm py-2 px-2 flex gap-2 items-center ${i === 0 ? "bg-[#808ef2]" : ""}`}
                key={n}
              >
                <Profile active={true} />
                <h2 className="text-white font-semibold">kazi arayn</h2>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-3 rounded-sm flex flex-col gap-2  ">
          <div className="flex items-center justify-between">
            <Profile />
            <Button
              className="p-2 rounded-sm sm:hidden "
              onClick={() => setShow((prev) => !prev)}
            >
              <BiMenu />
            </Button>
          </div>

          <div className=" flex-1  bg-black flex flex-col  gap-2 px-2 py-3">
            <div className="flex gap-2 items-center w-[80%]">
              <Profile />
              <p className="text-white bg-green-500 rounded-sm py-1 px-2">
                hii
              </p>
            </div>
            <div className="self-end flex gap-2 items-center justify-end w-[80%]">
              <p className="text-white bg-red-500 py-1 px-2 rounded-sm">
                how are you
              </p>
              <Profile />
            </div>

            <div className="flex gap-2 items-center w-[80%]">
              <Profile />
              <p className="text-white bg-green-500 rounded-sm py-1 px-2">
                i need your help
              </p>
            </div>
          </div>
          <div className="flex gap-2 items-center ">
            <SearchInput className="w-full" />
            <Button className="py-1">Send</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatCustomer;
