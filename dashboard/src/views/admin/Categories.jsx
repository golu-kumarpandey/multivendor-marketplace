// import { Link } from "react-router-dom";
import { Link } from "react-router-dom";
import Pagination from "../../components/Pagination";
import SearchInput from "../../components/SearchInput";
import { FaRegEdit } from "react-icons/fa";
import { MdOutlineFileUpload } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BeatLoader } from "react-spinners";
import { toast } from "react-hot-toast";
import {
  addCategory,
  clearMessage,
  getCategory,
} from "../../store/reducer/categoryReducer";

function Categories() {
  const [currentPage, setCurrentPage] = useState(1);
  const [perPageItem, setPerPageItem] = useState(5);

  const [searchValue, setSearchValue] = useState("");
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const dispatch = useDispatch();
  const { loading, successMessage, errorMessage, categories, totalCategory } =
    useSelector((state) => state.category);

  useEffect(() => {
    const obj = {
      perPage: parseInt(perPageItem, 10),
      page: parseInt(currentPage, 10),
      searchValue,
    };
    dispatch(getCategory(obj));
  }, [dispatch, searchValue, currentPage, perPageItem]);

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage);
      dispatch(clearMessage());
    }
    if (successMessage) {
      toast.success(successMessage);
      dispatch(clearMessage());
    }
  }, [errorMessage, successMessage, dispatch]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const nextPreviewUrl = file ? URL.createObjectURL(file) : "";
    setImagePreviewUrl(nextPreviewUrl);
    setImage(file);
  };

  const handleAddCategory = async (event) => {
    event.preventDefault();
    try {
      await dispatch(addCategory({ name, image })).unwrap();
      setName("");
      setImage(null);
      setImagePreviewUrl("");
    } catch {
      // Error toast is handled by errorMessage in useEffect
    }
  };

  return (
    <div className="flex flex-col gap-2 py-3">
      <div className="flex flex-col lg:flex-row gap-3 items-stretch">
        <div className="flex-2 min-w-0 w-full">
          <div className="py-3 px-2 bg-blue-600 rounded-sm flex flex-col h-full">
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
              <SearchInput
                onChange={(e) => {
                  setSearchValue(e.target.value);
                  setCurrentPage(1);
                }}
                value={searchValue}
              />
            </div>

            <div className="overflow-x-auto flex-1 mt-1.5">
              <table className="w-full border-collapse text-sm">
                <thead className="bg-blue-600">
                  <tr className="text-left uppercase text-white text-xs">
                    <th className="font-semibold py-2 px-3 border-b border-slate-700">
                      No
                    </th>
                    <th className="font-semibold py-2 px-3 border-b border-slate-700">
                      Image
                    </th>
                    <th className="font-semibold py-2 px-3 border-b border-slate-700">
                      Name
                    </th>
                    <th className="font-semibold py-2 px-3 border-b border-slate-700">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {categories.length > 0 ? (
                    categories.map((cat, index) => (
                      <tr
                        key={cat.id}
                        className="border-b border-slate-700 text-white"
                      >
                        <td className="py-1.5 px-3">
                          {(currentPage - 1) * perPageItem + index + 1}
                        </td>
                        <td className="py-1.5 px-3">
                          <img
                            className="h-8 w-8 object-cover rounded-sm"
                            src={cat.image}
                            alt={cat.name}
                          />
                        </td>
                        <td className="py-1.5 px-3 uppercase">{cat.name}</td>
                        <td className="py-1.5 px-3">
                          <div className="flex gap-2 items-center">
                            <Link className="bg-yellow-500 p-1.5 rounded-sm">
                              <FaRegEdit size={14} />
                            </Link>
                            <button className="cursor-pointer bg-red-600 p-1.5 rounded-sm">
                              <MdDelete size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr className="border-b border-slate-700 text-white">
                      <td colSpan={4} className="py-4 px-3 text-center">
                        No categories found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="shrink-0 mt-1">
              <Pagination
                perPageItem={perPageItem}
                showPageButton={5}
                totalItem={totalCategory}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            </div>
          </div>
        </div>
        <div className="bg-blue-600 flex-1 min-w-0 py-2 px-2 rounded-sm">
          <h1 className="text-center text-white text-xl ">Add Category</h1>
          <form className="space-y-2" noValidate onSubmit={handleAddCategory}>
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-white">
                Category Name
              </label>
              <SearchInput
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="image"
                className="h-50 w-full rounded-sm border border-dashed border-amber-50 flex flex-col gap-1 justify-center items-center cursor-pointer overflow-hidden"
              >
                {imagePreviewUrl ? (
                  <img
                    src={imagePreviewUrl}
                    alt="Selected category preview"
                    className="block h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <MdOutlineFileUpload color="#fff" fontSize={30} />
                    <span className="text-white">Select Image</span>
                  </>
                )}
              </label>
              <input
                type="file"
                id="image"
                name="image"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </div>
            <div className="mt-4">
              <button
                type="submit"
                disabled={loading}
                className="bg-red-500 w-full hover:shadow-red-500/50 hover:shadow-lg py-2 text-center rounded-sm cursor-pointer text-white disabled:opacity-50"
              >
                {loading ? <BeatLoader color="#fff" size={8} /> : "Add Category"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Categories;
