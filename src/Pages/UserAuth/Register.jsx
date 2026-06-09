import { useState } from "react";
import { UseAuth } from "../../Context/AuthContext";
import { useNavigate } from "react-router";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { Register } = UseAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const onchangeInfo = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password } = formData;
    if (!name.trim() || !email.trim() || !password.trim())
      return alert("Enter All Field");
    if (password.trim().length < 8)
      return alert("Password Must Be At Least 8 Caractere !");
    setLoading(true);
    try {
      const result = await Register(formData);
      if (!result.success) {
        alert(result.errors.join(","));
        return;
      }
      if (result.data.status) {
        alert(result.data.message);
        return navigate("/");
      }
      console.log(result.data);
    } catch (err) {
      console.log(err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-6 rounded-2xl bg-white p-8 shadow-xl shadow-gray-200/50"
      >
        {/* Title */}
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
          Create Account
        </h2>

        <div className="space-y-4">
          {/* Name Input Group */}
          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="name"
              className="text-sm font-semibold text-gray-700"
            >
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Full Name"
              onChange={onchangeInfo}
              value={formData.name}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-base text-gray-900 placeholder-gray-400 outline-none transition-all duration-200 focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
            />
          </div>

          {/* Email Input Group */}
          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="email"
              className="text-sm font-semibold text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="yourname@example.com"
              onChange={onchangeInfo}
              value={formData.email}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-base text-gray-900 placeholder-gray-400 outline-none transition-all duration-200 focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
            />
          </div>

          {/* Password Input Group */}
          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="password"
              className="text-sm font-semibold text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="********"
              onChange={onchangeInfo}
              value={formData.password}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-base text-gray-900 placeholder-gray-400 outline-none transition-all duration-200 focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
            />
          </div>
        </div>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600">
          Have an account?{" "}
          <a
            href="/"
            className="font-semibold text-indigo-600 hover:text-indigo-500 hover:underline transition-all duration-150"
          >
            Login
          </a>
        </p>

        {/* Submit Button */}
        <button
          disabled={loading}
          type="submit"
          className="w-full rounded-xl bg-indigo-600 py-3 text-base font-semibold text-white shadow-md shadow-indigo-600/20 transition-all duration-200 hover:bg-indigo-500 hover:shadow-indigo-600/30 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="h-5 w-5 animate-spin text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Registering...
            </span>
          ) : (
            "Register"
          )}
        </button>
      </form>
    </div>
  );
};

export default Register;
