import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-blue-800 shadow-sm">
      <Link
        to="/"
        className="text-xl font-bold text-white"
      >
        Task App
      </Link>

      <Link
        to="/all-task"
        className="text-white hover:text-green-700 font-medium"
      >
        All Task
      </Link>
    </nav>
  );
};

export default Navbar;
