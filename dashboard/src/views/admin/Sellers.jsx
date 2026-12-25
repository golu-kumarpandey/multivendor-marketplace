import { useState } from "react";
import SearchInput from "../../components/SearchInput";
import Pagination from "../../components/Pagination";
import { FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";

const Sellers = () => {
  const [perPageItem, setPerPageItem] = useState(5);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  return (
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
        <SearchInput
          onChange={(e) => setSearchValue(e.target.value)}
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
                Email
              </th>
              <th className="font-semibold px-1 py-2 text-sm border-b border-slate-700">
                Devision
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
            <tr className="  border-b border-slate-700 text-white ">
              <td className="py-1 px-2 ">#34343</td>
              <td className="py-1 px-2 ">
                <img
                  className="h-10 "
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D"
                />
              </td>
              <td className="py-1 px-2 ">kazi arayn</td>
              <td className="py-1 px-2 ">easy shop</td>
              <td className="py-1 px-2 ">pending</td>
              <td className="py-1 px-2 ">aryan@gmail.com</td>
              <td className="py-1 px-2 ">india</td>
              <td className="py-1 px-2 ">patna</td>
              <td className="py-1 px-2 text-center">
                <Link className="p-2 rounded-sm">
                  <FaEye />
                </Link>
              </td>
            </tr>
          </tbody>

          <tbody>
            <tr className="  border-b border-slate-700 text-white ">
              <td className="py-1 px-2 ">#34343</td>
              <td className="py-1 px-2 ">
                <img
                  className="h-10 "
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D"
                />
              </td>
              <td className="py-1 px-2 ">kazi arayn</td>
              <td className="py-1 px-2 ">easy shop</td>
              <td className="py-1 px-2 ">pending</td>
              <td className="py-1 px-2 ">aryan@gmail.com</td>
              <td className="py-1 px-2 ">india</td>
              <td className="py-1 px-2 ">patna</td>
              <td className="py-1 px-2 text-center">
                <Link className="p-2 rounded-sm">
                  <FaEye />
                </Link>
              </td>
            </tr>
          </tbody>

          <tbody>
            <tr className="  border-b border-slate-700 text-white ">
              <td className="py-1 px-2 ">#34343</td>
              <td className="py-1 px-2 ">
                <img
                  className="h-10 "
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D"
                />
              </td>
              <td className="py-1 px-2 ">kazi arayn</td>
              <td className="py-1 px-2 ">easy shop</td>
              <td className="py-1 px-2 ">pending</td>
              <td className="py-1 px-2 ">aryan@gmail.com</td>
              <td className="py-1 px-2 ">india</td>
              <td className="py-1 px-2 ">patna</td>
              <td className="py-1 px-2 text-center">
                <Link className="p-2 rounded-sm">
                  <FaEye />
                </Link>
              </td>
            </tr>
          </tbody>

          <tbody>
            <tr className="  border-b border-slate-700 text-white ">
              <td className="py-1 px-2 ">#34343</td>
              <td className="py-1 px-2 ">
                <img
                  className="h-10 "
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D"
                />
              </td>
              <td className="py-1 px-2 ">kazi arayn</td>
              <td className="py-1 px-2 ">easy shop</td>
              <td className="py-1 px-2 ">pending</td>
              <td className="py-1 px-2 ">aryan@gmail.com</td>
              <td className="py-1 px-2 ">india</td>
              <td className="py-1 px-2 ">patna</td>
              <td className="py-1 px-2 text-center">
                <Link className="p-2 rounded-sm">
                  <FaEye />
                </Link>
              </td>
            </tr>
          </tbody>

          <tbody>
            <tr className="  border-b border-slate-700 text-white ">
              <td className="py-1 px-2 ">#34343</td>
              <td className="py-1 px-2 ">
                <img
                  className="h-10 "
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D"
                />
              </td>
              <td className="py-1 px-2 ">kazi arayn</td>
              <td className="py-1 px-2 ">easy shop</td>
              <td className="py-1 px-2 ">pending</td>
              <td className="py-1 px-2 ">aryan@gmail.com</td>
              <td className="py-1 px-2 ">india</td>
              <td className="py-1 px-2 ">patna</td>
              <td className="py-1 px-2 text-center">
                <Link className="p-2 rounded-sm">
                  <FaEye />
                </Link>
              </td>
            </tr>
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
  );
};

export default Sellers;
