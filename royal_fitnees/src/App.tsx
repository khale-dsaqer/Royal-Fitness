import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Home from "./components/Home";
import Services from "./components/Servisces";
import About from "./components/About";
import Pricing from "./components/Pricing";
import Review from "./components/Review";
import Register  from "./components/Register";
import JoinUs from "./components/JoinUs";
import Footer from "./components/Footer";
export default function App() {
  return (
    <Routes>
      {/* 👈 أول صفحة: Login */}
      <Route path="/" element={<Login />} />

      {/* 👇 الصفحات بعد تسجيل الدخول */}
      <Route
        path="/home"
        element={
          <>
            <Navbar />
            <Home />
          </>
        }
      />
<Route path="/register" element={<Register />} />
      <Route
        path="/services"
        element={
          <>
            <Navbar />
            <Services />
          </>
        }
      />

      <Route
        path="/about"
        element={
          <>
            <Navbar />
            <About />
          </>
        }
      />

      <Route
        path="/pricing"
        element={
          <>
            <Navbar />
            <Pricing />
          </>
        }
      />

      <Route
        path="/review"
        element={
          <>
            <Navbar />
            <Review />
            <Footer />
          </>
        }
      />

        <Route
        path="/join-us"
        element={
          <>
            <Navbar />
            <JoinUs />
          </>
        }
      />

    </Routes>
  );
}
