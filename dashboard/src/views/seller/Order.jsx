import { useState } from "react";
import SearchInput from "../../components/SearchInput";
import Pagination from "../../components/Pagination";
import { FaEye } from "react-icons/fa";

import { Link } from "react-router-dom";
import Heading from "../../components/Heading";

const Order = () => {
  const [perPageItem, setPerPageItem] = useState(5);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="py-2 px-3">
      <Heading className="mb-3 text-black">Order Product</Heading>

      <div className="py-2 px-3 bg-blue-600 rounded">
        <div className="flex justify-between items-center">
          <select
            className="py-1 px-2  outline rounded-sm bg-white"
            onChange={(e) => setPerPageItem(parseInt(e.target.value))}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="15">15</option>
          </select>
          <div>
            <SearchInput
              onChange={(e) => setSearchValue(e.target.value)}
              value={searchValue}
            />
          </div>
        </div>
        <div className="overflow-x-auto py-2 px-1">
          <table className="border-collapse w-150 sm:w-full ">
            <thead>
              <tr className=" text-left uppercase text-white">
                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  orderId
                </th>

                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  price
                </th>
                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  payment status
                </th>
                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  order status
                </th>

                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  action
                </th>
              </tr>
            </thead>

            <tbody>
              {[1, 2, 3, 4, 5].map((e) => {
                return (
                  <tr
                    className="  border-b border-slate-700 text-white "
                    key={e}
                  >
                    <td className="py-1 px-2 ">#{e}</td>
                    <td className="py-1 px-2 ">$300</td>

                    <td className="py-1 px-2 ">pending</td>
                    <td className="py-1 px-2 ">pending</td>

                    <td className="py-1 px-2  flex gap-1 ">
                      <Link className="p-2 rounded-sm bg-blue-400">
                        <FaEye />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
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
    </div>
  );
};

export default Order;
