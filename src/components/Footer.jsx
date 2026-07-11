import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaLeaf,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-300 mt-16 border-t-2 border-slate-500">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-4 gap-10">

          <div>

            <div className="flex items-center mb-4">

              <FaLeaf className="text-red-800 text-3xl mr-2" />

              <h1 className="text-3xl font-bold">

                <span className="text-red-800">agro</span>

                <span className="text-slate-700">Care</span>

              </h1>

            </div>

            <p className="text-slate-700 leading-7">

              AgroCare helps farmers and agricultural experts
              identify plant diseases quickly using symptoms,
              recommend medicines, and promote healthier crops.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h2 className="text-xl font-bold text-red-800 mb-5">
              Quick Links
            </h2>

            <ul className="space-y-3 text-slate-700">

              <li>
                <Link to="/" className="hover:text-red-800">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/login" className="hover:text-red-800">
                  Expert Login
                </Link>
              </li>

              <li>
                <Link to="/register" className="hover:text-red-800">
                  Register
                </Link>
              </li>

              <li>
                <Link to="/admin/login" className="hover:text-red-800">
                  Admin Login
                </Link>
              </li>

            </ul>

          </div>

          {/* Features */}

          <div>

            <h2 className="text-xl font-bold text-red-800 mb-5">
              Features
            </h2>

            <ul className="space-y-3 text-slate-700">

              <li>Plant Disease Detection</li>

              <li>Expert Dashboard</li>

              <li>Disease Management</li>

              <li>Image Upload</li>

              <li>Smart Search</li>

              <li>Admin Panel</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h2 className="text-xl font-bold text-red-800 mb-5">
              Contact
            </h2>

            <div className="space-y-4 text-slate-700">

              <div className="flex items-center">
                <FaEnvelope className="mr-3 text-red-800" />
                <span>support@agrocare.com</span>
              </div>

              <div className="flex items-center">
                <FaPhoneAlt className="mr-3 text-red-800" />
                <span>+91 XXXXX XXXXX</span>
              </div>

              <div className="flex items-center">
                <FaMapMarkerAlt className="mr-3 text-red-800" />
                <span>India</span>
              </div>

            </div>

            <div className="flex gap-5 mt-6">

              <a href="#">
                <FaFacebook className="text-2xl text-red-800 hover:scale-110 transition" />
              </a>

              <a href="#">
                <FaInstagram className="text-2xl text-red-800 hover:scale-110 transition" />
              </a>

              <a href="#">
                <FaLinkedin className="text-2xl text-red-800 hover:scale-110 transition" />
              </a>

              <a href="#">
                <FaGithub className="text-2xl text-red-800 hover:scale-110 transition" />
              </a>

            </div>

          </div>

        </div>

        <hr className="my-8 border-slate-500" />

        <div className="flex flex-col md:flex-row justify-between items-center text-slate-700">

          <p>
            © {new Date().getFullYear()} AgroCare. All Rights Reserved.
          </p>

          <p className="mt-4 md:mt-0">
            Designed & Developed by <span className="font-bold text-red-800">Himanshu Mishra</span>
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;