/* eslint-disable no-unused-vars */
import { useState } from "react";
import { UseAuth } from "../../Context/AuthContext";

export default function EditProfile() {
  const { user } = UseAuth();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    password: user?.password || "",
    confirm_password: "",
  });

  const [phoneNumber, setPhoneNumber] = useState();
  const [image, setImage] = useState();
  const Url = import.meta.env.BASE_URL_API || "http://localhost:8000";

  const onchangeInfo = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleBtnImage = async (e) => {
    e.preventDefault();
    const formdata = new FormData();
    formdata.append("image", image);
    const xsrfToken = decodeURIComponent(
      document.cookie
        .split("; ")
        .find((row) => row.startsWith("XSRF-TOKEN="))
        ?.split("=")[1],
    );
    await fetch(`${Url}/sanctum/csrf-cookie`, {
      credentials: "include",
    });
    const result = await fetch(`${Url}/api/addImage`, {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "X-XSRF-TOKEN": xsrfToken,
      },
      body: formdata,
    });
    console.log(await result.json());
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      {/* Header Section */}
      <div className="w-full max-w-2xl text-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Edit Profile
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Update your personal information and account settings.
        </p>
      </div>

      <div className="w-full max-w-2xl space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-6 rounded-2xl border border-gray-100 shadow-sm gap-6 w-full max-w-2xl">
          <div className="flex flex-col items-center sm:items-start gap-4">
            <div className="flex items-center gap-4">
              {user?.image ? (
                <div className="w-20 h-20 rounded-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src={`http://localhost:8000/storage/${user?.image}`}
                    alt={user?.name}
                  />
                </div>
              ) : (
                <div className="w-20 h-20 rounded-full bg-linear-to-tr from-gray-900 to-gray-700 text-white border-2 border-white shadow-md flex items-center justify-center text-xl font-bold uppercase tracking-wider select-none">
                  {user?.name?.slice(0, 2)}
                </div>
              )}
              <form className="flex flex-col gap-2" onSubmit={handleBtnImage}>
                <label
                  htmlFor="image"
                  className="cursor-pointer inline-flex items-center justify-center px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 font-medium text-xs rounded-xl shadow-sm transition-all duration-200 active:scale-95"
                >
                  <span>Choose Image</span>
                  <input
                    type="file"
                    name="image"
                    id="image"
                    className="hidden"
                    onChange={(e) => {
                      setImage(e.target.files[0]);
                    }}
                  />
                </label>

                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-all duration-200 active:scale-95 text-center"
                >
                  Update Photo
                </button>
              </form>
            </div>
          </div>

          <div className="text-center sm:text-right space-y-1">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 mb-1">
              Active Profile
            </span>
            <h3 className="text-xl font-extrabold text-gray-950 tracking-tight">
              {user?.name || "Username"}
            </h3>
            <p className="text-sm font-medium text-gray-500">
              {user?.email || "email@example.com"}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <form className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                onChange={onchangeInfo}
                value={formData.name}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-gray-800"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  onChange={onchangeInfo}
                  value={formData.password}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-gray-800"
                />
              </div>
              <div>
                <label
                  htmlFor="confirm_password"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirm_pasword"
                  id="confirm_password"
                  onChange={onchangeInfo}
                  value={formData.confirm_password}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-gray-800"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-medium text-sm rounded-xl shadow-sm transition-all duration-200"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Add Your Phone Number
          </h2>
          <form className="flex flex-col sm:flex-row items-end gap-4">
            <div className="flex-1 w-full">
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Phone
              </label>
              <input
                type="text"
                name="phone"
                id="phone"
                placeholder="0623887124"
                onChange={(e) => setPhoneNumber(e.target.value)}
                value={phoneNumber}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-gray-800"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 bg-gray-900 hover:bg-gray-800 active:scale-95 text-white font-medium text-sm rounded-xl shadow-sm transition-all duration-200 whitespace-nowrap h-[46px]"
            >
              Add Phone
            </button>
          </form>
        </div>

        <div className="bg-red-50 p-6 rounded-2xl border border-red-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-red-800">
              Delete Your Account
            </h2>
            <p className="text-sm text-red-600 max-w-md">
              Please remember: if you delete your account, this action is
              permanent and you will never be able to recover your data.
            </p>
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2.5 bg-red-600 hover:bg-red-700 active:scale-95 text-white font-medium text-sm rounded-xl shadow-sm transition-all duration-200 text-center whitespace-nowrap"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
