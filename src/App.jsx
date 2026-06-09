/* eslint-disable no-useless-assignment */
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  NavLink,
} from "react-router";
// =========================================
import Login from "./Pages/UserAuth/Login";
import Register from "./Pages/UserAuth/Register";
import Navbar from "./Components/Navbar";
import Dashboard from "./Pages/Dashboard";
import Profile from "./Pages/Profile/Profile";
import EditProfile from "./Pages/Profile/EditProfile";
// =========================================
import { UseAuth } from "./Context/AuthContext";
// =========================================

const App = () => {
  const { Logout } = UseAuth();
  const linkes = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Login /> },
        { path: "/register", element: <Register /> },
      ],
    },
    {
      path: "/Dashboard",
      element: <DashboardLayout />,
      children: [
        { index: true, element: <Dashboard /> },
        { path: "/Dashboard/Profile", element: <Profile /> },
        { path: "/Dashboard/Edit", element: <EditProfile /> },
      ],
    },
  ]);

  function Layout() {
    return (
      <>
        <Navbar />
        <main>
          <Outlet />
        </main>
      </>
    );
  }

  function DashboardLayout() {
    const handleBtnLogout = () => {
      Logout();
    };
    return (
      <div className="flex min-h-screen bg-gray-50 text-gray-900">
        {/* 1. SIDEBAR */}
        <aside className="hidden w-64 border-r border-gray-100 bg-white p-6 md:block">
          <div className="mb-8">
            <span className="text-xl font-bold text-indigo-600">
              Admin<span className="text-gray-900">Panel</span>
            </span>
          </div>

          <nav className="space-y-1">
            <h1 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Main Menu
            </h1>
            <ul>
              <NavLink to="/Dashboard">
                <li className="mt-4 rounded-xl bg-indigo-50 px-4 py-3 font-semibold text-indigo-600 cursor-pointer">
                  Dashboard
                </li>
              </NavLink>
              <NavLink to="/Dashboard/Profile">
                <li className="mt-4 rounded-xl bg-indigo-50 px-4 py-3 font-semibold text-indigo-600 cursor-pointer">
                  Profile
                </li>
              </NavLink>
            </ul>
          </nav>
        </aside>

        {/* 2. MAIN CONTENT AREA */}
        <div className="flex flex-1 flex-col">
          {/* NAVBAR */}
          <header className="flex h-16 items-center justify-between border-b border-gray-100 bg-white px-6 sm:px-8">
            <div className="flex items-center gap-4">
              <div className="text-xl font-bold text-indigo-600 md:hidden">
                Logo
              </div>
              <h2 className="hidden text-lg font-semibold text-gray-700 md:block">
                Overview
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={handleBtnLogout}
                className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition-all duration-200 hover:bg-gray-50 hover:text-red-600 hover:border-red-100 active:scale-95"
              >
                Logout
              </button>
            </div>
          </header>

          {/* CONTENT */}
          <main className="flex-1 p-6 sm:p-8">
            <div className="mx-auto max-w-7xl">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    );
  }

  return <RouterProvider router={linkes} />;
};

export default App;
