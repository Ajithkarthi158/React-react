import { Link, Outlet } from "react-router-dom";

const Services = () => {
  return (
    <div>
      <h2>Services</h2>
      <Link to="web">Web Development</Link> | 
      <Link to="mobile">Mobile Apps</Link>

      <Outlet />
    </div>
  );
};

export default Services;