import React from "react";
import LogoFull from "../assets/IgnilLogoFull.png"
import "../styles/ProfileView.scss"
import { useNavigate, useLocation } from "react-router-dom";
import type { User } from "../services/apiServices";
interface NavBarProps {

 user: User;
}

const ProfBar: React.FC<NavBarProps> = ({user }) => {

    const navigate = useNavigate();
  return (
    <nav className="navbar">
      <img src={LogoFull} alt="Ignil Logo Full" className="MainLogo" />

      <div className="navbarActions">
        <button onClick={() =>  navigate("/main", { state: { user } })}>Home</button>
        <button onClick={() => window.location.href = "/"}>Logout</button>
      </div>
    </nav>
  );
};

export default ProfBar;
