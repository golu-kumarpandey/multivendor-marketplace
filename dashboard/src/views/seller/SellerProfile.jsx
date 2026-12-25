import { FaCloudUploadAlt, FaEdit } from "react-icons/fa";
import Image from "../../components/Image";
import Lable from "../../components/Lable";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Circles } from "react-loader-spinner";
import { BeatLoader } from "react-spinners";
import { toast } from "react-hot-toast";
import Button from "../../components/Button";
import SearchInput from "../../components/SearchInput";
import Heading from "../../components/Heading";
import {
  clearMessage,
  profile_image_upload,
  profile_info_add,
} from "../../store/reducer/authReducer";

function SellerProfile() {
  const dispatch = useDispatch();
  const { userInfo, successMessage, errorMessage } = useSelector(
    (state) => state.auth,
  );
  const [selectImage, setSelectImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [savingShop, setSavingShop] = useState(false);
  const [state, setState] = useState({
    division: "",
    district: "",
    shopName: "",
    sub_district: "",
  });

  const inputHandle = (e) => {
    setState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const add = async (e) => {
    e.preventDefault();
    setSavingShop(true);
    try {
      await dispatch(profile_info_add(state)).unwrap();
      setState({
        division: "",
        district: "",
        shopName: "",
        sub_district: "",
      });
    } catch {
      // Error toast is handled by errorMessage in useEffect
    } finally {
      setSavingShop(false);
    }
  };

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

  const profileImage = selectImage || userInfo?.image;

  const add_image = async (e) => {
    if (e.target.files.length > 0) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setSelectImage(url);

      const formData = new FormData();
      formData.append("image", file);
      setUploading(true);
      try {
        await dispatch(profile_image_upload(formData)).unwrap();
        setSelectImage("");
      } catch {
        setSelectImage("");
      } finally {
        setUploading(false);
      }
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-3 px-2 pb-2">
      <div className="flex-2 py-3 px-2 flex flex-col gap-2 bg-blue-600 rounded-sm">
        <div className="flex flex-col justify-center items-center">
          <Lable
            className="h-32 w-32 rounded-full bg-gray-700 overflow-hidden cursor-pointer caret-transparent relative ring-2 ring-white/40"
            htmlFor={"image"}
          >
            <div className="flex flex-col justify-center h-full w-full items-center">
              {profileImage ? (
                <Image
                  className="w-full h-full object-cover"
                  src={profileImage}
                />
              ) : (
                <div className="h-full w-full flex flex-col justify-center items-center cursor-pointer gap-1">
                  <span className="text-white">
                    <FaCloudUploadAlt fontSize={22} />
                  </span>
                  <span className="text-white text-xs">Select Image</span>
                </div>
              )}
            </div>

            {uploading && (
              <div className="absolute inset-0 z-50 flex bg-black/50 rounded-full justify-center items-center">
                <Circles
                  height="32"
                  width="32"
                  color="#fff"
                  ariaLabel="circles-loading"
                  visible={true}
                />
              </div>
            )}

            {!uploading && profileImage && (
              <div className="absolute inset-0 z-40 opacity-0 hover:opacity-100 flex transition-all duration-150 bg-black/40 rounded-full justify-center items-center">
                <FaCloudUploadAlt color="#fff" fontSize={20} />
              </div>
            )}
          </Lable>
          <input
            type="file"
            id="image"
            className="hidden"
            disabled={uploading}
            onChange={add_image}
          />
        </div>
        <div className="bg-slate-800 py-2 px-3 rounded-sm text-sm space-y-1">
          <div className="flex justify-end ">
            <Button className="w-fit bg-yellow-700">
              <FaEdit />
            </Button>
          </div>
          <div className="flex gap-2 items-center">
            <span className="text-white font-semibold">Name:</span>
            <span className="text-white">{userInfo?.name}</span>
          </div>

          <div className="flex gap-2 items-center">
            <span className="text-white font-semibold">Email:</span>
            <span className="text-white">{userInfo?.email}</span>
          </div>

          <div className="flex gap-2 items-center">
            <span className="text-white font-semibold">Role:</span>
            <span className="text-white capitalize">{userInfo?.role}</span>
          </div>

          <div className="flex gap-2 items-center">
            <span className="text-white font-semibold">Status:</span>
            <span className="text-white capitalize">{userInfo?.status}</span>
          </div>

          <div className="flex gap-2 items-center">
            <span className="text-white font-semibold">Payment Account:</span>
            {userInfo?.status === "active" ? (
              <span
                className={`${
                  userInfo?.payment === "active"
                    ? "bg-green-500"
                    : "bg-red-500"
                } text-white text-xs px-2 py-0.5 rounded-sm capitalize`}
              >
                {userInfo?.payment}
              </span>
            ) : (
              <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-sm">
                Click Active
              </span>
            )}
          </div>
        </div>
        {!userInfo?.shopInfo ? (
          <form
            onSubmit={add}
            className="space-y-2 bg-slate-800 rounded-sm py-2 px-3"
          >
            <div className="flex flex-col gap-1">
              <Lable htmlFor={"shopName"}>Shop Name</Lable>
              <SearchInput
                type={"text"}
                placeholder="Shop Name"
                id="shopName"
                name="shopName"
                value={state.shopName}
                onChange={inputHandle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <Lable htmlFor={"division"}>Division</Lable>
              <SearchInput
                type={"text"}
                placeholder="Division"
                id="division"
                name="division"
                value={state.division}
                onChange={inputHandle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <Lable htmlFor={"district"}>District</Lable>
              <SearchInput
                type={"text"}
                placeholder="District"
                id="district"
                name="district"
                value={state.district}
                onChange={inputHandle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <Lable htmlFor={"sub_district"}>Sub District</Lable>
              <SearchInput
                type={"text"}
                placeholder="Sub District"
                id="sub_district"
                name="sub_district"
                value={state.sub_district}
                onChange={inputHandle}
              />
            </div>
            <Button type="submit" disabled={savingShop}>
              {savingShop ? <BeatLoader color="#fff" size={8} /> : "Save"}
            </Button>
          </form>
        ) : (
          <div className="bg-slate-800 py-2 px-3 rounded-sm text-sm space-y-1">
            <div className="flex justify-end">
              <Button className="w-fit bg-yellow-700">
                <FaEdit />
              </Button>
            </div>
            <div className="flex gap-2 items-center">
              <span className="text-white font-semibold">Shop Name:</span>
              <span className="text-white">{userInfo?.shopInfo?.shopName}</span>
            </div>
            <div className="flex gap-2 items-center">
              <span className="text-white font-semibold">Division:</span>
              <span className="text-white">{userInfo?.shopInfo?.division}</span>
            </div>
            <div className="flex gap-2 items-center">
              <span className="text-white font-semibold">District:</span>
              <span className="text-white">{userInfo?.shopInfo?.district}</span>
            </div>
            <div className="flex gap-2 items-center">
              <span className="text-white font-semibold">Sub District:</span>
              <span className="text-white">
                {userInfo?.shopInfo?.sub_district}
              </span>
            </div>
          </div>
        )}
      </div>
      <div className="flex-1">
        <div className="py-3 px-2 bg-blue-600 rounded-sm">
          <Heading>Change Password</Heading>

          <form className="space-y-2 rounded-sm">
            <div className="flex flex-col gap-1">
              <Lable htmlFor={"changeEmail"}>Email</Lable>
              <SearchInput
                type={"email"}
                placeholder="email"
                id="changeEmail"
                name="email"
              />
            </div>

            <div className="flex flex-col gap-1">
              <Lable htmlFor={"oldPassword"}>Old Password</Lable>
              <SearchInput
                type={"password"}
                placeholder="old password"
                id="oldPassword"
                name="old_password"
              />
            </div>

            <div className="flex flex-col gap-1">
              <Lable htmlFor={"newPassword"}>New Password</Lable>
              <SearchInput
                type={"password"}
                placeholder="new password"
                id="newPassword"
                name="new_password"
              />
            </div>
            <Button>Save</Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SellerProfile;
