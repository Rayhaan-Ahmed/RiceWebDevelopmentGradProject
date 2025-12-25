import React from "react";
import LogoFull from "../assets/IgnilLogoFull.png"
import "../styles/MainView.scss"
import { useNavigate, useLocation } from "react-router-dom";
import { type User, loginUser, logoutUser} from "../services/apiServices";

interface NavBarProps {
  setSearchQuery: (query: string) => void;
 user: User;
}


const NavBar: React.FC<NavBarProps> = ({ setSearchQuery, user }) => {

    const navigate = useNavigate();
    function handleLogout() {

  const result = logoutUser();
  navigate("/");
}
  return (
    <nav className="navbar">
      <img src={LogoFull} alt="Ignil Logo Full" className="MainLogo" />
      <input
        type="text"
        placeholder="Search posts or authors..."
        onChange={(e) => setSearchQuery(e.target.value)}
        className="navbarSearch"
      />
      <div className="navbarActions">

        <button onClick={() =>  navigate("/profile", { state: { user } })}>Profile</button>
        <button onClick={() => handleLogout()}>Logout</button>
      </div>
    </nav>
  );
};

export default NavBar;
