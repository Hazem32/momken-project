import { Outlet } from "react-router-dom";
import Navbar from "../components/ui/Navbar";
import Nav from "../components/ui/Nav";
import Footer from "../components/ui/Footer";
import GoUpButton from "@/components/ui/GoUpButton";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <Nav />

      <main className=""> 
        <Outlet />
      </main>

      <Footer />

      <GoUpButton/>
    </div>
  );
};

export default Layout;
