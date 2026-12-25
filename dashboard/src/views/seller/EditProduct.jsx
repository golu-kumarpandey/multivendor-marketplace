import Heading from "../../components/Heading";
import Button from "../../components/Button";
import SearchInput from "../../components/SearchInput";
import Lable from "../../components/Lable";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { BeatLoader } from "react-spinners";
import { Circles } from "react-loader-spinner";
import { toast } from "react-hot-toast";
import { MdOutlineFileUpload } from "react-icons/md";
import TextArea from "../../components/TextArea";
import { getCategory } from "../../store/reducer/categoryReducer";
import {
  clearMessage,
  get_product,
  product_image_update,
  update_product,
} from "../../store/reducer/productReducer";

const EditProduct = () => {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.category);
  const { product, loading, successMessage, errorMessage } = useSelector(
    (state) => state.product,
  );

  const [formDetails, setFromDetails] = useState({
    productName: "",
    category: "",
    price: "",
    discription: "",
    productBrand: "",
    productStock: "",
    discount: "",
    images: [],
  });
  const [showCategory, setShowCategory] = useState(false);
  const [serachValue, setSearchValue] = useState("");
  const [loadedProductId, setLoadedProductId] = useState(null);
  const [uploadingImageIndex, setUploadingImageIndex] = useState(null);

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
    if (productId) {
      dispatch(get_product(productId));
    }
  }, [dispatch, productId]);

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

  if (
    product &&
    String(product.product_id) === String(productId) &&
    loadedProductId !== product.product_id
  ) {
    setLoadedProductId(product.product_id);
    setFromDetails({
      productName: product.name || "",
      category: product.category || "",
      price: product.price ?? "",
      discription: product.description || "",
      productBrand: product.brand || "",
      productStock: product.stock ?? "",
      discount: product.discount ?? "",
      images: Array.isArray(product.images)
        ? product.images
        : product.image
          ? [product.image]
          : [],
    });
  }

  const filteredCategories = serachValue
    ? categories.filter((cat) =>
        cat.name.toLocaleLowerCase().includes(serachValue.toLocaleLowerCase()),
      )
    : categories;

  const handleSearchCategory = (e) => {
    setSearchValue(e.target.value);
  };

  const handleSelectCat = (value) => {
    setShowCategory(false);
    setSearchValue("");
    setFromDetails((prev) => ({
      ...prev,
      category: value,
    }));
  };

  const handleChangeImage = async (e, i) => {
    const file = e.target.files[0];
    if (!file) return;

    const oldImage = formDetails.images[i];
    const imgUrl = URL.createObjectURL(file);

    const updateUrl = [...formDetails.images];
    updateUrl[i] = imgUrl;
    setFromDetails((prev) => ({
      ...prev,
      images: updateUrl,
    }));
    setUploadingImageIndex(i);

    try {
      const data = await dispatch(
        product_image_update({ oldImage, newImage: file, productId }),
      ).unwrap();
      if (Array.isArray(data?.product?.images)) {
        setFromDetails((prev) => ({
          ...prev,
          images: data.product.images,
        }));
      }
    } catch {
      // Revert preview to original image on failure
      setFromDetails((prev) => {
        const reverted = [...prev.images];
        reverted[i] = oldImage;
        return { ...prev, images: reverted };
      });
    } finally {
      setUploadingImageIndex(null);
    }
  };

  const handleAddImages = (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const imgUrls = [...files].map((file) => URL.createObjectURL(file));
    setFromDetails((prev) => ({
      ...prev,
      images: [...prev.images, ...imgUrls],
    }));
  };

  const handleChangeInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFromDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const obj = {
      name: formDetails.productName,
      category: formDetails.category,
      description: formDetails.discription,
      discount: formDetails.discount,
      price: formDetails.price,
      brand: formDetails.productBrand,
      stock: formDetails.productStock,
      productId,
    };
    try {
      await dispatch(update_product(obj)).unwrap();
      setFromDetails({
        productName: "",
        category: "",
        price: "",
        discription: "",
        productBrand: "",
        productStock: "",
        discount: "",
        images: [],
      });
    } catch {
      // Error toast is handled by errorMessage in useEffect
    }
  };

  return (
    <div className="py-2 px-3 bg-blue-600 flex-1">
      <div className="flex flex-row justify-between items-center mb-2">
        <Heading>Edit Product</Heading>
        <Link
          to="../all-product"
          className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-1.5 rounded-sm text-sm"
        >
          All Product
        </Link>
      </div>
      <div>
        <form onSubmit={handleFormSubmit} className=" flex flex-col gap-1">
          <div className="grid grid-cols-2 gap-4  ">
            <div className="flex flex-col gap-1">
              <div className="flex flex-col gap-1 ">
                <Lable htmlFor={"productName"}>Product Name</Lable>
                <SearchInput
                  type={"text"}
                  placeholder="product name"
                  id="productName"
                  name="productName"
                  value={formDetails.productName}
                  onChange={handleChangeInput}
                />
              </div>

              <div className="flex flex-col gap-1  w-full">
                <Lable>Category</Lable>

                <div className="relative w-full">
                  <SearchInput
                    readonly={true}
                    placeholder="select category"
                    className="w-full caret-transparent cursor-pointer text-black uppercase"
                    onClick={() => setShowCategory((prev) => !prev)}
                    id={"category"}
                    name="category"
                    value={formDetails.category}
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
                        {filteredCategories &&
                          filteredCategories.length > 0 &&
                          filteredCategories.map((e) => (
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
                <Lable>Price</Lable>
                <SearchInput
                  type={"number"}
                  placeholder="price"
                  id="price"
                  name={"price"}
                  value={formDetails.price}
                  onChange={handleChangeInput}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex flex-col gap-1 ">
                <Lable>Product Brand</Lable>
                <SearchInput
                  type={"text"}
                  placeholder="product brand"
                  id="productBrand"
                  name={"productBrand"}
                  value={formDetails.productBrand}
                  onChange={handleChangeInput}
                />
              </div>

              <div className="flex flex-col gap-1 ">
                <Lable>Product Stock</Lable>
                <SearchInput
                  type={"number"}
                  placeholder="product stock"
                  id="productStock"
                  name={"productStock"}
                  value={formDetails.productStock}
                  onChange={handleChangeInput}
                />
              </div>

              <div className="flex flex-col gap-1 ">
                <Lable>Discount</Lable>
                <SearchInput
                  type={"number"}
                  id={"discount"}
                  name={"discount"}
                  placeholder="0"
                  className={"text-black"}
                  value={formDetails.discount}
                  onChange={handleChangeInput}
                />
              </div>
            </div>
          </div>

          <div className="w-full flex  flex-col gap-1  ">
            <Lable>Description</Lable>
            <TextArea
              value={formDetails.discription}
              name={"discription"}
              id={"discription"}
              onChange={handleChangeInput}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {formDetails.images &&
              formDetails.images.length > 0 &&
              formDetails.images.map((img, i) => (
                <Lable
                  key={i}
                  className="rounded-sm cursor-pointer relative overflow-hidden"
                  htmlFor={`image-${i}`}
                >
                  <img
                    className="h-50 w-full object-cover rounded-sm"
                    src={img}
                    alt={`preview-${i}`}
                  />
                  {uploadingImageIndex === i && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-sm z-10">
                      <Circles
                        height="32"
                        width="32"
                        color="#fff"
                        ariaLabel="circles-loading"
                        visible={true}
                      />
                    </div>
                  )}
                  <input
                    className="hidden"
                    type="file"
                    id={`image-${i}`}
                    disabled={uploadingImageIndex === i}
                    onChange={(e) => handleChangeImage(e, i)}
                  />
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
                onChange={handleAddImages}
              />
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full mt-2">
            {loading ? <BeatLoader color="#fff" size={8} /> : "Save Changes"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
