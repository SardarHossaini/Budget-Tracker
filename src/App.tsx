import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import "./assets/style/style.scss";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Blogs from "./pages/blogs";
import Contact from "./pages/Contact";
import Login from "./pages/login";
import Dashboard from "./pages/admin/dashboard";
import RequiredAuth from "./components/RequiredAuth";
import Show from "./pages/admin/services/Show";
import Create from "./pages/admin/services/Create";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/services" element={<Services />}></Route>
          <Route path="/projects" element={<Projects />}></Route>
          <Route path="/blogs" element={<Blogs />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/admin/login" element={<Login />}></Route>
          <Route
            path="/admin/dashboard"
            element={
              <RequiredAuth>
                <Dashboard />
              </RequiredAuth>
            }
          ></Route>
          <Route
            path="/admin/services"
            element={
              <RequiredAuth>
                <Show />
              </RequiredAuth>
            }
          ></Route>
          <Route
            path="/admin/services/create"
            element={
              <RequiredAuth>
                <Create />
              </RequiredAuth>
            }
          ></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
