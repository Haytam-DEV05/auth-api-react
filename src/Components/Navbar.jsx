import { NavLink } from "react-router";

export default function Navbar() {
  const linkes = [
    { id: 1, name: "Dashboard", href: "/Dashboard" },
    { id: 2, name: "Login", href: "/" },
    { id: 3, name: "Register", href: "/Register" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <span className="text-xl font-bold tracking-tight text-indigo-600 cursor-pointer">
            My<span className="text-gray-900">App</span>
          </span>
        </div>

        <ul className="flex items-center gap-2 sm:gap-4">
          {linkes.map((link) => {
            return (
              <li key={link.id}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-indigo-50 text-indigo-600"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
