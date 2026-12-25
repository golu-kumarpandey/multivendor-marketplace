import { useState } from "react";
import SearchInput from "../../components/SearchInput";
import Pagination from "../../components/Pagination";
import { FaEye, FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { Link } from "react-router-dom";
import Heading from "../../components/Heading";

const DiscountProduct = () => {
  const [perPageItem, setPerPageItem] = useState(5);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="py-2 px-3">
      <Heading className="mb-3 text-black">Discount Product</Heading>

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
                  No
                </th>

                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  image
                </th>
                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  name
                </th>
                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  category
                </th>

                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  brand
                </th>

                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  Price
                </th>

                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  Discount
                </th>
                <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                  Stock
                </th>
                <th className="font-semibold text-center px-1 py-2 text-sm border-b border-slate-700">
                  Action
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
                    <td className="py-1 px-2 ">
                      <img
                        className="h-10 "
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D"
                      />
                    </td>

                    <td className="py-1 px-2 ">kazi aaryan</td>
                    <td className="py-1 px-2 ">Electronics</td>
                    <td className="py-1 px-2 ">Bazaz</td>
                    <td className="py-1 px-2 ">$300</td>
                    <td className="py-1 px-2 ">90%</td>
                    <td className="py-1 px-2 ">20</td>
                    <td className="py-1 px-2 text-center flex gap-1 justify-center">
                      <Link className="p-2 rounded-sm bg-blue-400">
                        <FaEye />
                      </Link>
                      <Link className="p-2 rounded-sm bg-yellow-300">
                        <FaRegEdit />
                      </Link>
                      <Link className="p-2 rounded-sm bg-red-600">
                        <MdDeleteOutline />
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

export default DiscountProduct;
