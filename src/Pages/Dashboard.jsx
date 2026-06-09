import { useEffect } from "react";
import { UseAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router";

export default function Dashboard() {
  const { user } = UseAuth();
  const navigate = useNavigate();
  const checkUser = () => {
    const isExists = JSON.parse(localStorage.getItem("user")) || user;
    if (!isExists) return navigate("/");
  };

  useEffect(() => {
    checkUser();
  }, []);

  return (
    <div>
      <h1>Helle {user?.name}</h1>
    </div>
  );
}
