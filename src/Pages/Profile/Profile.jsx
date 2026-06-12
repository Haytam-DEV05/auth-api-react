import { UseAuth } from "../../Context/AuthContext";
import { NavLink } from "react-router";

export default function Profile() {
  const { user } = UseAuth();
  return (
    <>
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Header Section */}
        <div className="w-full max-w-md text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Profile
          </h1>
          <p className="mt-2 text-sm text-gray-600">Info About User</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all hover:shadow-2xl">
          {/* Top Decorative Banner */}
          <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
            {user?.image ? (
              <div className="w-20 h-20 rounded-full overflow-hidden">
                <img src={`http://localhost:8000/storage/${user?.image}`} />
              </div>
            ) : (
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md border-4 border-white text-2xl font-bold text-indigo-600 uppercase">
                {user?.name ? user.name.slice(0, 2) : "U"}
              </div>
            )}
          </div>

          {/* User Info Body */}
          <div className="p-6 space-y-6">
            <div className="space-y-4">
              {/* User ID */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="text-sm font-medium text-gray-500">
                  User ID
                </span>
                <span className="text-sm font-mono font-semibold text-gray-800 bg-gray-100 px-2 py-1 rounded">
                  #{user?.id}
                </span>
              </div>

              {/* Name */}
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-500">
                  Full Name
                </span>
                <span className="text-lg font-semibold text-gray-900 mt-0.5">
                  {user?.name}
                </span>
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-500">
                  Email Address
                </span>
                <span className="text-base text-gray-700 font-medium mt-0.5">
                  {user?.email}
                </span>
              </div>
            </div>

            {/* Footer & Action Section */}
            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-xs text-gray-400">
                <span className="block">Created At</span>
                <span className="font-medium text-gray-600">
                  {user?.created_at?.slice(0, 10)}
                </span>
              </div>

              <NavLink to="/Dashboard/Edit">
                <button className="w-full sm:w-auto px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-medium text-sm rounded-xl shadow-sm transition-all duration-200 ease-in-out text-center">
                  Edit
                </button>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
