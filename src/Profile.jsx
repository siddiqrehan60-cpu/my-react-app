import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  const getProfile = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:5000/profile", {
      method: "GET",
      headers: {
        Authorization: token,
      },
    });

    const data = await response.json();

    console.log(data);

    setUser(data);
  };

  useEffect(() => {
    getProfile();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      <h1>Profile Page</h1>

      <h2>Name: {user.name}</h2>
      <h2>Email: {user.email}</h2>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Profile;