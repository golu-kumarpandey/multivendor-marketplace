import { List } from "react-window";

const rowComponent = ({ index, style }) => {
  return (
    <li
      className="grid  grid-cols-5 gap-2 text-white  py-1"
      key={index}
      style={style}
    >
      <div className="px-2 py-1">
        <span>{index + 1}</span>
      </div>
      <div>
        <span>$300</span>
      </div>

      <div>
        <button className=" bg-blue-300 px-1  cursor-pointer rounded-sm">
          pending
        </button>
      </div>

      <div>
        <span>20 dec 2027</span>
      </div>

      <div>
        <button className=" bg-blue-300 px-1 rounded-sm cursor-pointer">
          pending
        </button>
      </div>
    </li>
  );
};

const PaymentRequest = () => {
  return (
    <div className="px-3 py-2 overflow-x-auto bg-blue-600">
      <h1 className="uppercase text-center font-semibold text-white mb-3">
        Withdrawal Request
      </h1>
      <div className="grid py-2 px-1 grid-cols-5 gap-2 bg-[#98b5f3] text-white font-bold rounded-sm mb-3">
        <div>No</div>
        <div>Amount</div>
        <div>Status</div>
        <div>Date</div>
        <div>Action</div>
      </div>

      <ul className="overflow-x-auto w-full h-full  overflow-y-auto  ">
        <List
          rowComponent={rowComponent}
          rowCount={1000}
          rowHeight={45}
          rowProps={{}}
          style={{ width: "100%" }}
        />
      </ul>
    </div>
  );
};

export default PaymentRequest;
