import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About"
import Posts from "./Pages/Posts";
import Layout from "./Layout/Layout";
import Board from "./Pages/Board"
import Library from "./Pages/Library"
import News from "./Pages/News";
import Partners from "./Pages/Partners"
import Protocols from "./Pages/Protocols";
import Activities from "./Pages/Activities";
import Achievements from "./Pages/Achievements";
import Donation from "./Pages/Donation";
import ContactUs from "./Pages/ContactUs";
import Volunteer from "./Pages/Volunteer";
import DetailsCard from "@/components/ui/DetailsCard";



function App() {
  return (
    <>
     <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Posts" element={<Posts />} />
        <Route path="/Board" element={<Board />} />
        <Route path="/Library" element={<Library />} />
        <Route path="/News" element={<News />} />
        <Route path="/Partners" element={<Partners />} />
        <Route path="/Protocols" element={<Protocols />} />
        <Route path="/Activities" element={<Activities />} />
        <Route path="/Achievements" element={<Achievements />} />
        <Route path="/Donation" element={<Donation />} />
        <Route path="/ContactUs" element={<ContactUs />} />
        <Route path="/Volunteer" element={<Volunteer />} />
        <Route path="/details/:id" element={<DetailsCard />} />
      </Route>
    </Routes>
    </>
  );
}

export default App;


