import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import SelectOption from "../../components/SelectOption";
import {
  get_all_sellers,
  get_seller,
} from "../../store/reducer/sellerReducer";

const SellerDetails = () => {
  const { sellerId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { seller, sellers } = useSelector((state) => state.seller);

  useEffect(() => {
    if (sellerId) {
      dispatch(get_seller(sellerId));
    }
  }, [dispatch, sellerId]);

  useEffect(() => {
    if (sellers.length === 0) {
      dispatch(get_all_sellers({ perPage: 100, page: 1, searchValue: "" }));
    }
  }, [dispatch, sellers.length]);

  const currentIndex = sellers.findIndex(
    (s) => String(s.id) === String(sellerId),
  );
  const prevSeller = currentIndex > 0 ? sellers[currentIndex - 1] : null;
  const nextSeller =
    currentIndex !== -1 && currentIndex < sellers.length - 1
      ? sellers[currentIndex + 1]
      : null;

  return (
    <div className="py-2 px-3">
      <h1 className="text-black font-bold text-xl mb-2">Seller Details</h1>
      <div className="py-2 px-3 bg-blue-600 rounded-sm">
        <div className="rounded-sm mb-2">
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
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div className="flex flex-row gap-3 items-center">
            <SelectOption listValue={["Active", "DeActive"]} />
            <Button>Submit</Button>
          </div>

          {sellers.length > 1 && currentIndex !== -1 && (
            <div className="flex items-center gap-2 text-sm text-white">
              <button
                type="button"
                disabled={!prevSeller}
                onClick={() => navigate(`../seller-detail/${prevSeller.id}`)}
                className="px-3 py-1.5 rounded-sm bg-slate-800 hover:bg-slate-900 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Prev
              </button>
              <span className="font-medium">
                {currentIndex + 1} / {sellers.length}
              </span>
              <button
                type="button"
                disabled={!nextSeller}
                onClick={() => navigate(`../seller-detail/${nextSeller.id}`)}
                className="px-3 py-1.5 rounded-sm bg-slate-800 hover:bg-slate-900 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default SellerDetails;
