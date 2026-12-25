import Button from "../../components/Button";
import SelectOption from "../../components/SelectOption";

const SellerDetails = () => {
  return (
    <div className="py-2 px-3">
      <h1 className="text-black font-bold text-xl mb-2">Seller Details</h1>
      <div className="py-2 px-3 bg-blue-600">
        <div className=" rounded-sm mb-2">
          <div className="flex flex-row gap-5 items-start">
            <div className="shrink-0">
              <img
                className="  h-50 w-50 rounded-sm"
                src="https://images.unsplash.com/photo-1654110455429-cf322b40a906?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZmlsZSUyMGltYWdlfGVufDB8fDB8fHww"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-white font-bold text-xl">Basic Info</h2>
              <div className="py-2 px-3 rounded-sm  font-semibold bg-blue-300">
                <div className="flex items-center gap-1 mb-1">
                  <span>Name :</span>
                  <span> Raju kumar </span>
                </div>
                <div className="flex items-center gap-1 mb-1">
                  <span>Email :</span>
                  <span>Raju@gamil.com</span>
                </div>
                <div className="flex items-center gap-1 mb-1">
                  <span>Role :</span>
                  <span> Seller</span>
                </div>
                <div className="flex items-center gap-1 mb-1">
                  <span>Status :</span>
                  <span> Active </span>
                </div>
                <div className="flex items-center gap-1 mb-1">
                  <span>Payment Status :</span>
                  <span> Active </span>
                </div>
              </div>
            </div>

            <div className="flex-1 ">
              <h2 className="text-white font-bold  text-xl">Address</h2>
              <div className="py-2 px-3 font-semibold rounded-sm bg-blue-300 ">
                <div className="flex items-center gap-1 mb-1">
                  <span>Shop name :</span>
                  <span> Easy shop </span>
                </div>
                <div className="flex items-center gap-1 mb-1">
                  <span>Division :</span>
                  <span>Dhaka</span>
                </div>
                <div className="flex items-center gap-1 mb-1">
                  <span>District :</span>
                  <span> Dhaka</span>
                </div>
                <div className="flex items-center gap-1 mb-1">
                  <span>State :</span>
                  <span> Dhaka</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-row gap-3 items-center">
          <SelectOption listValue={["Active", "InActive"]} />
          <Button>Submit</Button>
        </div>
      </div>
    </div>
  );
};
export default SellerDetails;
