import { useEffect } from "react";

const Home = () => {
  useEffect(() => {
    console.log("Home Loaded");
  }, []);

  return <h2>Welcome to My Portfolio</h2>;
};

export default Home;