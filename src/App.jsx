import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Service from "./Service";
import Contact from "./Contact";
import Profile from "./Profile";
import ThemeContext from "./ThemeContext";

const Web = () => <h3>Web Development</h3>;
const Mobile = () => <h3>Mobile Development</h3>;

function App() {
  return (
    <ThemeContext>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route path="/service" element={<Service />}>
            <Route path="web" element={<Web />} />
            <Route path="mobile" element={<Mobile />} />
          </Route>

          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </ThemeContext>
  );
}

export default App;