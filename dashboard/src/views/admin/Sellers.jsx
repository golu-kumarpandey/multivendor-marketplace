import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import SearchInput from "../../components/SearchInput";
import Pagination from "../../components/Pagination";
import { FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";
import { get_all_sellers } from "../../store/reducer/sellerReducer";

const Sellers = () => {
  const dispatch = useDispatch();
  const { sellers, totalSeller } = useSelector((state) => state.seller);

  const [perPageItem, setPerPageItem] = useState(5);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(
      get_all_sellers({
        perPage: parseInt(perPageItem, 10),
        page: parseInt(currentPage, 10),
        searchValue,
      }),
    );
  }, [dispatch, perPageItem, searchValue, currentPage]);

  return (
    <div className="py-2 px-3 bg-blue-600 rounded">
      <div className="flex justify-between items-center">
        <select
          className="py-1 px-2 outline rounded-sm bg-white"
          value={perPageItem}
          onChange={(e) => {
            setPerPageItem(parseInt(e.target.value, 10));
            setCurrentPage(1);
          }}
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="15">15</option>
        </select>
        <SearchInput
          onChange={(e) => {
            setSearchValue(e.target.value);
            setCurrentPage(1);
          }}
          value={searchValue}
        />
      </div>
      <div className="overflow-x-auto py-2 px-1">
        <table className="border-collapse w-150 sm:w-full">
          <thead>
            <tr className="text-left uppercase text-white">
              <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                No
              </th>
              <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                Image
              </th>
              <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                Name
              </th>
              <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                Shop Name
              </th>
              <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                Payment Status
              </th>
              <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                Status
              </th>
              <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                Email
              </th>
              <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                Division
              </th>
              <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                District
              </th>
              <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {sellers.length > 0 ? (
              sellers.map((s, i) => (
                <tr
                  className="border-b border-slate-700 text-white"
                  key={s.id || i}
                >
                  <td className="py-1.5 px-2">
                    {(currentPage - 1) * perPageItem + i + 1}
                  </td>
                  <td className="py-1.5 px-2">
                    {s.image ? (
                      <img
                        className="h-10 w-10 object-cover rounded-sm"
                        src={s.image}
                        alt={s.name}
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-sm bg-blue-300 text-slate-800 text-xs font-semibold flex items-center justify-center">
                        N/A
                      </div>
                    )}
                  </td>
                  <td className="py-1.5 px-2">{s.name}</td>
                  <td className="py-1.5 px-2">
                    {s.shopInfo?.shopName || "—"}
                  </td>
                  <td className="py-1.5 px-2 capitalize">{s.payment}</td>
                  <td className="py-1.5 px-2 capitalize">{s.status}</td>
                  <td className="py-1.5 px-2">{s.email}</td>
                  <td className="py-1.5 px-2">
                    {s.shopInfo?.division || "—"}
                  </td>
                  <td className="py-1.5 px-2">
                    {s.shopInfo?.district || "—"}
                  </td>
                  <td className="py-1.5 px-2">
                    <Link
                      to={`../seller-detail/${s.id}`}
                      state={{ hideStatusForm: true }}
                      className="inline-flex p-1.5 rounded-sm bg-green-500 hover:bg-green-600"
                    >
                      <FaEye size={14} />
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr className="border-b border-slate-700 text-white">
                <td colSpan={10} className="py-4 px-2 text-center">
                  No sellers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {totalSeller <= perPageItem ? (
        ""
      ) : (
        <div className="mt-2">
          <Pagination
            totalItem={totalSeller}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            perPageButton={5}
            perPageItem={perPageItem}
          />
        </div>
      )}
    </div>
  );
};

export default Sellers;
