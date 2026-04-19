import { Link, Outlet } from "react-router-dom";

const Service = () => {
  return (
    <div>
      <h1 ><u>Service</u></h1>
      <Link to="web">Web Development <img src="https://wpastra.com/wp-content/uploads/2022/11/create-a-web-design-portfolio-website.jpg" alt="" className="websiteOne"/></Link>  <br />
      <Link to="mobile">Mobile Apps <img src="https://cdn.dribbble.com/users/3638179/screenshots/6681338/photo_portfolio_app_ui_template.jpg" alt="" className="mobileOne"/></Link>
      <h2 className="oneOne"><u>Web Development</u></h2>
      <h3>Build responsive websites using React, Create dynamic and interactive UI, Ensure cross-browser compatibility</h3>
      <h2 className="twoTwo"> <u>Mobile Apps</u></h2>
      <h3>Clean and modern design, Mobile-first responsive layouts, User-friendly navigation</h3>
      <Outlet />
    </div>
  );
};

export default Service;