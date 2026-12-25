import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import SearchInput from "../../components/SearchInput";
import Pagination from "../../components/Pagination";
import { FaEye, FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { Link } from "react-router-dom";

import Heading from "../../components/Heading";
import { get_products } from "../../store/reducer/productReducer";

const AllProduct = () => {
  const dispatch = useDispatch();
  const { products, totalProduct } = useSelector((state) => state.product);

  const [perPageItem, setPerPageItem] = useState(5);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const obj = {
      perPage: parseInt(perPageItem, 10),
      page: parseInt(currentPage, 10),
      searchValue,
    };
    dispatch(get_products(obj));
  }, [dispatch, searchValue, currentPage, perPageItem]);

  return (
    <div className="w-full px-2 pb-2 flex flex-col gap-2">
      <Heading className="text-slate-800!">All Product</Heading>
      <div className="w-full p-3 bg-blue-600 rounded-sm flex flex-col">
        <div className="flex justify-between items-center shrink-0">
          <select
            className="py-1 px-2  outline rounded-sm bg-white"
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
          <div>
            <SearchInput
              onChange={(e) => {
                setSearchValue(e.target.value);
                setCurrentPage(1);
              }}
              value={searchValue}
            />
          </div>
        </div>
        <div className="overflow-hidden flex-1 mt-2">
          <table className="border-collapse w-full text-xs sm:text-sm">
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
              {products.length > 0 ? (
                products.map((p, i) => {
                  const previewImg =
                    Array.isArray(p.images) && p.images.length > 0
                      ? p.images[0]
                      : p.image;
                  return (
                    <tr
                      className="border-b border-slate-700 text-white"
                      key={p.product_id || i}
                    >
                      <td className="py-1 px-2">
                        {(currentPage - 1) * perPageItem + i + 1}
                      </td>
                      <td className="py-1 px-2">
                        <img
                          className="h-10 w-10 object-cover rounded-sm"
                          src={previewImg}
                          alt={p.name}
                        />
                      </td>
                      <td className="py-1 px-2">
                        {p?.name?.length > 15
                          ? `${p.name.slice(0, 15)}...`
                          : p.name}
                      </td>
                      <td className="py-1 px-2 uppercase">{p.category}</td>
                      <td className="py-1 px-2">{p.brand}</td>
                      <td className="py-1 px-2">${p.price}</td>
                      <td className="py-1 px-2">
                        {Number(p.discount) === 0 ? (
                          <span>No Discount</span>
                        ) : (
                          <span>{p.discount}%</span>
                        )}
                      </td>
                      <td className="py-1 px-2">{p.stock}</td>
                      <td className="py-1 px-2 align-middle">
                        <div className="flex gap-1 justify-center items-center">
                          <Link className="p-1 rounded-sm bg-blue-400">
                            <FaEye size={12} />
                          </Link>
                          <Link
                            className="p-1 rounded-sm bg-yellow-300"
                            to={`../edit-product/${p.product_id}`}
                          >
                            <FaRegEdit size={12} />
                          </Link>
                          <Link className="p-1 rounded-sm bg-red-600">
                            <MdDeleteOutline size={12} />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr className="border-b border-slate-700 text-white">
                  <td colSpan={9} className="py-4 px-2 text-center">
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {totalProduct <= perPageItem ? (
          ""
        ) : (
          <div className="shrink-0 mt-2">
            <Pagination
              totalItem={totalProduct}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              perPageButton={5}
              perPageItem={perPageItem}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default AllProduct;
