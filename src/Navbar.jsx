import { Link } from "react-router-dom";
import { useContext, useCallback } from "react";
import { ThemeContext } from "./ThemeContext";
import './index.css'

const Navbar = () => {
  const { toggleTheme } = useContext(ThemeContext);

  const handleTheme = useCallback(() => {
    toggleTheme();
  }, [toggleTheme]);

  return (
    <nav className="navBar">
      <Link to="/">Home</Link>  
      <Link to="/about">About</Link>  
      <Link to="/Service">Service</Link>  
      <Link to="/contact">Contact</Link>  
      <Link to="/profile">Profile</Link>

    </nav> 
  );
};

export default Navbar;