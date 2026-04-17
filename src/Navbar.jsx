import { Link } from "react-router-dom";
import { useContext, useCallback } from "react";
import { ThemeContext } from "./ThemeContext";

const Navbar = () => {
  const { toggleTheme } = useContext(ThemeContext);

  const handleTheme = useCallback(() => {
    toggleTheme();
  }, [toggleTheme]);

  return (
    <nav>
      <Link to="/">Home</Link> | 
      <Link to="/about">About</Link> | 
      <Link to="/services">Services</Link> | 
      <Link to="/contact">Contact</Link> | 
      <Link to="/profile">Profile</Link>

      <button onClick={handleTheme}>Toggle Theme</button>
    </nav>
  );
};

export default Navbar;