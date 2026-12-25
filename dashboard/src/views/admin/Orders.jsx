import { useState } from "react";
import SearchInput from "../../components/SearchInput";
import Dropdown from "../../components/Dropdown";
import Pagination from "../../components/Pagination";

const Orders = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [perPageItem, setPerPageItem] = useState(5);

  const [searchValue, setSearchValue] = useState("");
  const [showTable, setShowTable] = useState(true);
  return (
    <div className="py-2 px-3 bg-blue-600">
      <div className="flex justify-between items-center">
        <select
          className="py-1 px-2  outline rounded-sm bg-white"
          onChange={(e) => setPerPageItem(parseInt(e.target.value))}
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="15">15</option>
        </select>
        <SearchInput
          onChange={(e) => setSearchValue(e.target.value)}
          value={searchValue}
        />
      </div>
      <div className="overflow-x-auto py-2 px-1">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left uppercase text-white">
              <th className="font-semibold py-3 px-4 border-b border-slate-700">
                orderId
              </th>
              <th className="font-semibold py-3 px-4 border-b border-slate-700">
                Price
              </th>
              <th className="font-semibold py-3 px-4 border-b border-slate-700">
                Payment status
              </th>
              <th className="font-semibold py-3 px-4 border-b border-slate-700">
                Order status
              </th>
              <th className="font-semibold py-3 px-4 border-b border-slate-700">
                Action
              </th>
              <th className="font-semibold py-3 px-4 border-b border-slate-700">
                <Dropdown
                  onClick={() => setShowTable((prev) => !prev)}
                  isOpen={showTable}
                />
              </th>
            </tr>
          </thead>

          <tbody>
            <tr className="  border-b border-slate-700 text-white ">
              <td className="py-3 px-4 ">#34343</td>
              <td className="py-3 px-4 ">654</td>
              <td className="py-3 px-4 ">Pending</td>
              <td className="py-3 px-4 ">Pending</td>
              <td className="py-3 px-4 ">View</td>
              <td className="py-3 px-4 ">
                <Dropdown
                  onClick={() => setShowTable((prev) => !prev)}
                  isOpen={showTable}
                />
              </td>
            </tr>
          </tbody>

          {showTable && (
            <tbody
              className={`bg-[#808ef2] w-full ${showTable ? "visible" : "invisible"} transition-all duration-200`}
            >
              <tr className="  border-b border-slate-700 text-white ">
                <td className="py-3 px-4 ">#34343</td>
                <td className="py-3 px-4 ">654</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 " colSpan={2}>
                  View
                </td>
              </tr>
              <tr className="  border-b border-slate-700 text-white ">
                <td className="py-3 px-4 ">#34343</td>
                <td className="py-3 px-4 ">654</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 " colSpan={2}>
                  View
                </td>
              </tr>
              <tr className="  border-b border-slate-700 text-white ">
                <td className="py-3 px-4 ">#34343</td>
                <td className="py-3 px-4 ">654</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4" colSpan={2}>
                  View
                </td>
              </tr>
              <tr className="  border-b border-slate-700 text-white ">
                <td className="py-3 px-4 ">#34343</td>
                <td className="py-3 px-4 ">654</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 " colSpan={2}>
                  View
                </td>
              </tr>
            </tbody>
          )}

          <tbody>
            <tr className="  border-b border-slate-700 text-white ">
              <td className="py-3 px-4 ">#34343</td>
              <td className="py-3 px-4 ">654</td>
              <td className="py-3 px-4 ">Pending</td>
              <td className="py-3 px-4 ">Pending</td>
              <td className="py-3 px-4 ">View</td>
              <td className="py-3 px-4 ">
                <Dropdown
                  onClick={() => setShowTable((prev) => !prev)}
                  isOpen={showTable}
                />
              </td>
            </tr>
          </tbody>

          {showTable && (
            <tbody
              className={`bg-[#808ef2] w-full ${showTable ? "visible" : "invisible"} transition-all duration-200`}
            >
              <tr className="  border-b border-slate-700 text-white ">
                <td className="py-3 px-4 ">#34343</td>
                <td className="py-3 px-4 ">654</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 " colSpan={2}>
                  View
                </td>
              </tr>
              <tr className="  border-b border-slate-700 text-white ">
                <td className="py-3 px-4 ">#34343</td>
                <td className="py-3 px-4 ">654</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 " colSpan={2}>
                  View
                </td>
              </tr>
              <tr className="  border-b border-slate-700 text-white ">
                <td className="py-3 px-4 ">#34343</td>
                <td className="py-3 px-4 ">654</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4" colSpan={2}>
                  View
                </td>
              </tr>
              <tr className="  border-b border-slate-700 text-white ">
                <td className="py-3 px-4 ">#34343</td>
                <td className="py-3 px-4 ">654</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 ">Pending</td>
                <td className="py-3 px-4 " colSpan={2}>
                  View
                </td>
              </tr>
            </tbody>
          )}
        </table>
      </div>
      <div>
        <Pagination
          totalItem={50}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          perPageButton={5}
          perPageItem={perPageItem}
        />
      </div>
    </div>
  );
};

export default Orders;
