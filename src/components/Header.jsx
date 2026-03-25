import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <header>
        <nav className="bg-green-500 text-5xl text-white p-4 flex gap-4">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <Link to="/contact" className="hover:underline">
            Contact
          </Link>
        </nav>
      </header>
    </>
  );
};

export default Header;
