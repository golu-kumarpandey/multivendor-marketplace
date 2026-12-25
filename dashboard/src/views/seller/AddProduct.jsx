import Heading from "../../components/Heading";
import Button from "../../components/Button";
import SearchInput from "../../components/SearchInput";
import Lable from "../../components/Lable";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BeatLoader } from "react-spinners";
import { toast } from "react-hot-toast";
import TextArea from "../../components/TextArea";
import { MdOutlineFileUpload } from "react-icons/md";
import { TiDelete } from "react-icons/ti";
import { getCategory } from "../../store/reducer/categoryReducer";
import {
  add_product,
  clearMessage,
} from "../../store/reducer/productReducer";

const AddProduct = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.category);
  const { loading, successMessage, errorMessage } = useSelector(
    (state) => state.product,
  );

  const [state, setState] = useState({
    name: "",
    description: "",
    discount: "",
    price: "",
    brand: "",
    stock: "",
  });

  const [showCategory, setShowCategory] = useState(false);
  const [selectCat, setSelectCat] = useState("select category");
  const [category, setCategory] = useState("");
  const [serachValue, setSearchValue] = useState("");
  const [images, setImages] = useState([]);
  const [selectImage, setSelectImage] = useState([]);

  useEffect(() => {
    dispatch(
      getCategory({
        searchValue: "",
        page: "",
        perPage: "",
      }),
    );
  }, [dispatch]);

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

  const inputHandle = (e) => {
    setState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const filteredCategories = serachValue
    ? categories.filter((cat) =>
        cat.name.toLocaleLowerCase().includes(serachValue.toLocaleLowerCase()),
      )
    : categories;

  const handleSearchCategory = (e) => {
    setSearchValue(e.target.value);
  };

  const handleSelectCat = (value) => {
    setSelectCat(value);
    setCategory(value);
    setShowCategory(false);
    setSearchValue("");
  };

  const handleSelectImage = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      const fileArray = [...files];
      const imgUrls = fileArray.map((file) => URL.createObjectURL(file));
      setImages((prev) => [...prev, ...fileArray]);
      setSelectImage((prev) => [...prev, ...imgUrls]);
    }
  };

  const handleChangeImage = (e, i) => {
    const file = e.target.files[0];
    if (!file) return;
    const imgUrl = URL.createObjectURL(file);
    const updatedFiles = [...images];
    const updatedUrls = [...selectImage];
    updatedFiles[i] = file;
    updatedUrls[i] = imgUrl;
    setImages(updatedFiles);
    setSelectImage(updatedUrls);
  };

  const handleDeleteImage = (i) => {
    setImages((prev) => prev.filter((_, index) => index !== i));
    setSelectImage((prev) => prev.filter((_, index) => index !== i));
  };

  const add = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", state.name);
    formData.append("description", state.description);
    formData.append("price", state.price);
    formData.append("stock", state.stock);
    formData.append("category", category);
    formData.append("discount", state.discount);
    formData.append("shopName", "Easy Shop");
    formData.append("brand", state.brand);

    for (let i = 0; i < images.length; i++) {
      formData.append("images", images[i]);
    }

    try {
      await dispatch(add_product(formData)).unwrap();
      setState({
        name: "",
        description: "",
        discount: "",
        price: "",
        brand: "",
        stock: "",
      });
      setCategory("");
      setSelectCat("select category");
      setImages([]);
      setSelectImage([]);
    } catch {
      // Error toast is handled by errorMessage in useEffect
    }
  };

  return (
    <div className="py-2 px-3 bg-blue-600 flex-1">
      <div className="flex flex-row justify-between items-center">
        <Heading>Add Product</Heading>
        <Button className="bg-blue-700 hover:bg-blue-800 text-white">
          All Product
        </Button>
      </div>
      <div>
        <form onSubmit={add} className=" flex flex-col gap-1">
          <div className="grid grid-cols-2 gap-4  ">
            <div className="flex flex-col gap-1">
              <div className="flex flex-col gap-1 ">
                <Lable htmlFor={"productName"}>Product Name</Lable>
                <SearchInput
                  type={"text"}
                  placeholder="product name"
                  id="productName"
                  name="name"
                  value={state.name}
                  onChange={inputHandle}
                />
              </div>

              <div className="flex flex-col gap-1  w-full">
                <Lable>Category</Lable>

                {/* Parent — sirf relative */}
                <div className="relative w-full">
                  <SearchInput
                    readonly={true}
                    placeholder={selectCat}
                    value={category}
                    className="w-full caret-transparent cursor-pointer uppercase"
                    onClick={() => setShowCategory((prev) => !prev)}
                    id={"category"}
                    name="category"
                  />

                  {showCategory && (
                    <div className="absolute top-full left-0 w-full z-50 bg-gray-600 rounded-sm py-2 px-1 ">
                      <SearchInput
                        placeholder="search"
                        className="w-full"
                        onChange={handleSearchCategory}
                        value={serachValue}
                      />
                      <div className="overflow-y-auto scrollbar-none h-50">
                        {filteredCategories.map((e) => (
                          <button
                            key={e.id}
                            type="button"
                            onClick={() => handleSelectCat(e.name)}
                            className="block w-full text-left text-white uppercase py-2 px-2 hover:bg-blue-500 sticky"
                          >
                            {e.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1 ">
                <Lable htmlFor={"price"}>Price</Lable>
                <SearchInput
                  type={"number"}
                  placeholder="price"
                  id="price"
                  name="price"
                  value={state.price}
                  onChange={inputHandle}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex flex-col gap-1 ">
                <Lable htmlFor={"productBrand"}>Product Brand</Lable>
                <SearchInput
                  type={"text"}
                  placeholder="product brand"
                  id="productBrand"
                  name="brand"
                  value={state.brand}
                  onChange={inputHandle}
                />
              </div>

              <div className="flex flex-col gap-1 ">
                <Lable htmlFor={"productStock"}>Product Stock</Lable>
                <SearchInput
                  type={"number"}
                  placeholder="product stock"
                  id="productStock"
                  name="stock"
                  value={state.stock}
                  onChange={inputHandle}
                />
              </div>

              <div className="flex flex-col gap-1 ">
                <Lable htmlFor={"discount"}>Discount</Lable>
                <SearchInput
                  type={"number"}
                  id={"discount"}
                  name="discount"
                  placeholder="0"
                  value={state.discount}
                  onChange={inputHandle}
                />
              </div>
            </div>
          </div>

          <div className="w-full flex  flex-col gap-1  ">
            <Lable htmlFor={"description"}>Description</Lable>
            <TextArea
              id="description"
              name="description"
              placeholder="description"
              value={state.description}
              onChange={inputHandle}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {selectImage.map((img, i) => (
              <Lable
                key={i}
                className="rounded-sm cursor-pointer relative"
                htmlFor={`image-${i}`}
              >
                <img
                  className="h-50 w-full object-cover rounded-sm"
                  src={img}
                  alt={`preview-${i}`}
                />
                <input
                  className="hidden"
                  type="file"
                  id={`image-${i}`}
                  onChange={(e) => handleChangeImage(e, i)}
                />
                <button
                  type="button"
                  onClick={() => handleDeleteImage(i)}
                  className="h-6 w-6 bg-blue-700 rounded-full absolute top-1 right-1 flex items-center justify-center p-0 cursor-pointer hover:bg-blue-800"
                >
                  <TiDelete color="#fff" size={18} />
                </button>
              </Lable>
            ))}

            <div className="rounded-sm border-dashed border-white cursor-pointer border flex justify-center items-center h-50">
              <label
                htmlFor="selectImage"
                className="flex flex-col justify-center items-center cursor-pointer w-full h-full"
              >
                <span className="text-white text-2xl">
                  <MdOutlineFileUpload />
                </span>
                <span className="text-white text-sm">select image</span>
              </label>

              <input
                type="file"
                multiple
                id="selectImage"
                className="hidden"
                onChange={handleSelectImage}
              />
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? <BeatLoader color="#fff" size={8} /> : "Add Product"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
