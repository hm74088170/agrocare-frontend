import { LuLogIn } from "react-icons/lu";
import { GrUserAdmin } from "react-icons/gr";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="md:bg-slate-300 md:shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row items-center justify-between py-4">

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-red-800 font-bold text-3xl sm:text-4xl md:text-2xl">
              Agro
            </span>

            <span className="text-slate-700 font-bold text-3xl sm:text-4xl md:text-2xl ml-1">
              Care
            </span>
          </Link>

          {/* Right Icons */}
          <div className="flex items-center gap-6 mt-4 md:mt-0">

            <Link
              to="/login"
              className="text-2xl hover:text-green-700 transition"
              title="Expert Login"
            >
              <LuLogIn />
            </Link>

            <Link
              to="/admin/login"
              className="text-2xl hover:text-green-700 transition"
              title="Admin Login"
            >
              <GrUserAdmin />
            </Link>

          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;