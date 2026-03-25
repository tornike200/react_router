import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const Leyout = () => {
  return (
    <>
      <Header />

      <main className="flex justify-center py-5 bg-[#F4D04E]">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default Leyout;
