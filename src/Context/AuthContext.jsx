/* eslint-disable react-hooks/set-state-in-effect */
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const UseAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const Url = import.meta.env.BASE_URL_API || "http://localhost:8000/api";

  const [user, setUser] = useState(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user") || null));
  }, []);

  // LOGIN =>
  const Login = async (info) => {
    try {
      const res = await fetch(`${Url}/login`, {
        method: "post",
        body: JSON.stringify(info),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      const data = await res.json();
      if (!res.ok) {
        return {
          success: false,
          errors: Object.values(data.errors || {}).flat(),
          data,
        };
      }
      if (data.status) {
        localStorage.setItem("user", JSON.stringify(data.data));
        setUser(data.data); // HNAYA GHADI NHAT L USER LI RJA3 LIYA MAN DATABASE
      }
      return {
        success: true,
        data,
      };
    } catch (err) {
      console.log(err);
      return {
        success: false,
        error: err.message,
      };
    }
  };

  // REGISTER =>
  const Register = async (info) => {
    try {
      const res = await fetch(`${Url}/register`, {
        method: "post",
        body: JSON.stringify(info),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      if (res.status == 422) {
        console.log("eror");
      }
      const data = await res.json();
      console.log(data);
      if (!res.ok) {
        return {
          success: false,
          errors: Object.values(data.errors || {}).flat(),
          data,
        };
      }
      return {
        success: true,
        data,
      };
    } catch (err) {
      console.log("from catch : ", err);
    }
  };

  const Logout = () => {
    localStorage.removeItem("user");
    window.location = "/";
  };

  const value = { Login, Register, Logout, user };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
