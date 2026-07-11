import { LuLogIn } from "react-icons/lu";
import { GrUserAdmin } from "react-icons/gr";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="h-auto bg-transparent flex flex-col items-center py-4
                md:h-16 md:bg-slate-300 md:flex-row md:justify-between md:px-12">

      <Link to="/" className="flex items-center md:flex-row">
        <span className="text-red-800 font-bold text-4xl md:text-xl">
          agro
        </span>

        <span className="text-slate-700 font-bold text-5xl md:text-2xl md:ml-1">
          Care
        </span>
      </Link>

      <div className="flex items-center gap-4 md:gap-12 mt-3 md:mt-0">

        {/* Expert Login */}
        <Link
          to="/login"
          className="text-3xl md:text-2xl"
          title="Expert Login"
        >
          <LuLogIn />
        </Link>

        {/* Admin Login */}
        <Link
          to="/admin/login"
          className="text-3xl md:text-2xl"
          title="Admin Login"
        >
          <GrUserAdmin />
        </Link>

      </div>

    </nav>
  );
};

export default Navbar;