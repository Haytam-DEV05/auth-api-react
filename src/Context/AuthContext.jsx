/* eslint-disable react-hooks/set-state-in-effect */
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const UseAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const Url = import.meta.env.BASE_URL_API || "http://localhost:8000";

  const [user, setUser] = useState(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user") || null));
    console.log(JSON.parse(localStorage.getItem("user")));
  }, []);

  const getXsrfToken = () => {
    const xsrfToken = decodeURIComponent(
      document.cookie
        .split("; ")
        .find((row) => row.startsWith("XSRF-TOKEN="))
        ?.split("=")[1],
    );
    return xsrfToken;
  };

  // LOGIN =>
  const Login = async (info) => {
    try {
      await fetch(`${Url}/sanctum/csrf-cookie`, {
        credentials: "include",
      });
      const res = await fetch(`${Url}/api/login`, {
        method: "post",
        body: JSON.stringify(info),
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-XSRF-TOKEN": getXsrfToken(),
        },
      });
      const data = await res.json();
      console.log("res : ", res);
      if (!res.ok) {
        return {
          success: false,
          errors: Object.values(data.errors || {}).flat(),
          data,
        };
      }
      if (data.status) {
        setUser(data.data); // HNAYA GHADI NHAT L USER LI RJA3 LIYA MAN DATABASE
        localStorage.setItem("user", JSON.stringify(data.data));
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
      await fetch(`${Url}/sanctum/csrf-cookie`, {
        credentials: "include",
      });
      const res = await fetch(`${Url}/api/register`, {
        method: "post",
        body: JSON.stringify(info),
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-XSRF-TOKEN": getXsrfToken(),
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

  const Logout = async () => {
    await fetch(`${Url}/sanctum/csrf-cookie`, {
      credentials: "include",
    });
    const res = await fetch(`${Url}/api/logout`, {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "X-XSRF-TOKEN": getXsrfToken(),
      },
    });
    const { message } = await res.json();
    alert(message);
    localStorage.removeItem("user");
    window.location = "/";
    return;
  };

  const value = { Login, Register, Logout, user };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
