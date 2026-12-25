import { MdCurrencyExchange } from "react-icons/md";
import SearchInput from "../../components/SearchInput";
import Button from "../../components/Button";
import { List } from "react-window";

const rowComponet = ({ index, style }) => {
  return (
    <div
      style={style}
      className="hover:bg-blue-400 flex flex-row gap-1 items-center border-b border-b-slate-800 py-3 cursor-pointer "
      key={index}
    >
      <span className="py-2 px-2 text-white flex-1 ">#{index}</span>
      <span className="py-2 px-2 text-white flex-1">$300</span>

      <span className="py-2 px-2 text-white flex-1">pending</span>

      <span className="py-2 px-2  text-white flex-2  ">24 Dec 2023</span>
    </div>
  );
};

function Payment() {
  return (
    <div className="px-2 py-2 ">
      <div className="mb-2  grid grid-cols-1  md:grid-cols-2  lg:grid-cols-4 gap-3">
        <div className="round-sm bg-[#d1ded5] flex justify-between items-center py-3 px-2">
          <div className="flex flex-col gap-1 justify-center">
            <span className="text-smblack font-bold text-xl">$300</span>
            <span className=" text-gray-800 font-bold">Total Sales</span>
          </div>
          <div className="h-11 w-11 rounded-full flex justify-center items-center bg-red-600">
            <MdCurrencyExchange />
          </div>
        </div>

        <div className="round-sm bg-[#ffe6ff] flex justify-between items-center py-3 px-2">
          <div className="flex flex-col gap-1 justify-center">
            <span className="text-black font-bold text-xl">20</span>
            <span className=" text-gray-800 font-bold">Products</span>
          </div>
          <div className="h-11 w-11 rounded-full flex justify-center items-center bg-[#8c1486]">
            <MdCurrencyExchange />
          </div>
        </div>

        <div className="round-sm bg-[#e6fae8] flex justify-between items-center py-3 px-2">
          <div className="flex flex-col gap-1 justify-center">
            <span className="text-black font-bold text-xl">50</span>
            <span className=" text-gray-800 font-bold">Saller</span>
          </div>
          <div className="h-11 w-11 rounded-full flex justify-center items-center bg-[#006903]">
            <MdCurrencyExchange />
          </div>
        </div>

        <div className="round-sm bg-[#ededff] flex justify-between items-center  py-3 px-2">
          <div className="flex flex-col gap-1 justify-center">
            <span className="text-black font-bold text-xl">$20</span>
            <span className=" text-gray-800 font-bold">Orders</span>
          </div>
          <div className="h-11 w-11 rounded-full flex justify-center items-center bg-[#0512ff]">
            <MdCurrencyExchange />
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 grid-cols-1 gap-2">
        <div className="bg-blue-600 py-2 px-3 flex flex-col gap-1 rounded-sm">
          <h1 className="text-white ">Sending Request</h1>
          <div className="flex gap-2 items-center ">
            <SearchInput className={"w-full"} type={"number"} placeholder="0" />
            <Button>Submit</Button>
          </div>
          <h1 className="text-white ">Pending Request</h1>
          <div className="overflow-x-auto ">
            <div className="flex gap-2 items-center bg-blue-300 rounded-sm">
              <span className="text-white flex-1 p-1 uppercase"> No</span>
              <span className="text-white flex-1 p-1 uppercase">Price</span>
              <span className="text-white flex-1 p-1 uppercase">Status</span>
              <span className="text-white flex-1 p-1 uppercase">Date</span>
            </div>
            <div>
              <List
                rowComponent={rowComponet}
                rowCount={1000}
                rowProps={{}}
                rowHeight={25}
                style={{ height: 300 }}
              />
            </div>
          </div>
        </div>

        <div className="bg-blue-600 py-2 px-3 flex flex-col gap-1 rounded-sm">
          <h1 className="text-white ">Success Request</h1>
          <div className="overflow-x-auto ">
            <div className="flex gap-2 items-center bg-blue-300 rounded-sm">
              <span className="text-white flex-1 p-1 uppercase"> No</span>
              <span className="text-white flex-1 p-1 uppercase">Price</span>
              <span className="text-white flex-1 p-1 uppercase">Status</span>
              <span className="text-white flex-1 p-1 uppercase sm:flex-2">
                Date
              </span>
            </div>
            <div className="flex flex-col gap-3 overflow-x-auto">
              <List
                rowComponent={rowComponet}
                rowCount={1000}
                rowProps={{}}
                rowHeight={25}
                style={{ height: 350 }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
