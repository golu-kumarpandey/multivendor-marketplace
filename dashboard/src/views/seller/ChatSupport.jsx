import Profile from "../../components/Profile";
import Button from "../../components/Button";

import SearchInput from "../../components/SearchInput";
const ChatSupport = () => {
  //   const [show, setShow] = useState(true);

  return (
    <div className="relative py-2 px-3 bg-blue-600 rounded-sm  h-120 sm:h-full   flex flex-col gap-2">
      <div className=" flex gap-3 flex-1 ">
        <div className="flex-3 rounded-sm flex flex-col gap-2  ">
          <div className="flex items-center justify-between">
            <Profile />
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

export default ChatSupport;
