import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import { get_seller } from "../../store/reducer/sellerReducer";

const SellerDetails = () => {
  const { sellerId } = useParams();
  const dispatch = useDispatch();
  const { seller } = useSelector((state) => state.seller);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (sellerId) {
      dispatch(get_seller(sellerId));
    }
  }, [dispatch, sellerId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ sellerId, status });
  };

  return (
    <div className="py-2 px-3">
      <h1 className="text-black font-bold text-xl mb-2">Seller Details</h1>
      <div className="py-3 px-4 bg-blue-600 rounded-sm">
        <div className="rounded-sm mb-3">
          <div className="flex flex-col md:flex-row gap-5 items-start">
            <div className="shrink-0">
              {seller?.image ? (
                <img
                  className="h-44 w-44 object-cover rounded-sm"
                  src={seller.image}
                  alt={seller.name}
                />
              ) : (
                <div className="h-44 w-44 rounded-sm bg-blue-300 flex items-center justify-center text-sm font-semibold text-slate-800">
                  Image Not Uploaded
                </div>
              )}
            </div>
            <div className="flex-1 w-full">
              <h2 className="text-white font-bold text-xl mb-1">Basic Info</h2>
              <div className="py-2 px-3 rounded-sm font-semibold bg-blue-300 space-y-1 text-sm">
                <div className="flex items-center gap-1">
                  <span>Name :</span>
                  <span>{seller?.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>Email :</span>
                  <span>{seller?.email}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>Role :</span>
                  <span className="capitalize">{seller?.role}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>Status :</span>
                  <span className="capitalize">{seller?.status}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>Payment Status :</span>
                  <span className="capitalize">{seller?.payment}</span>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full">
              <h2 className="text-white font-bold text-xl mb-1">Address</h2>
              <div className="py-2 px-3 font-semibold rounded-sm bg-blue-300 space-y-1 text-sm">
                <div className="flex items-center gap-1">
                  <span>Shop name :</span>
                  <span>{seller?.shopInfo?.shopName || "—"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>Division :</span>
                  <span>{seller?.shopInfo?.division || "—"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>District :</span>
                  <span>{seller?.shopInfo?.district || "—"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>Sub District :</span>
                  <span>{seller?.shopInfo?.sub_district || "—"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-row gap-3 items-center"
        >
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            required
            className="px-4 py-2 focus:border-indigo-200 outline-none bg-blue-500 border border-slate-300 rounded-sm text-white text-sm"
          >
            <option value="">--Select Status--</option>
            <option value="active">Active</option>
            <option value="deActive">Deactive</option>
          </select>
          <Button
            type="submit"
            className="bg-red-500 hover:bg-red-600 text-white px-7 py-2 rounded-sm text-sm"
          >
            Submit
          </Button>
        </form>
      </div>
    </div>
  );
};
export default SellerDetails;
