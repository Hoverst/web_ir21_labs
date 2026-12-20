import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import "./styles/base.css";

export default function App() {
  return (
    <div className="app-container">
      <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
