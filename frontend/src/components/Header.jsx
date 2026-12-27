import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MdEmail } from "react-icons/md";
import { IoMdPhonePortrait, IoMdArrowDropdown } from "react-icons/io";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
  FaUser,
  FaLock,
  FaList,
  FaHeart,
  FaTimes,
} from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shops" },
  { label: "Blog", to: "/blog" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

const Header = () => {
  const { pathname } = useLocation();
  const user = true;
  const wishlistCount = 4;
  const cartCount = 4;

  const [showLang, setShowLang] = useState(false);
  const [language, setLanguage] = useState("English");
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <div className="w-full bg-white">
      {/* Header Top Bar */}
      <div className="header-top bg-[#caddff] md-lg:hidden">
        <div className="w-[85%] lg-max:w-[90%] mx-auto">
          <div className="flex w-full justify-between items-center h-[50px] text-slate-600 text-sm">
            {/* Left: Email & Phone */}
            <ul className="flex justify-start items-center gap-8 font-semibold text-black">
              <li className="flex relative justify-center items-center gap-2 text-sm after:absolute after:h-[18px] after:w-[1px] after:bg-[#afafaf] after:-right-[16px]">
                <span>
                  <MdEmail size={16} />
                </span>
                <span>support@gmail.com</span>
              </li>

              <li className="flex relative justify-center items-center gap-2 text-sm">
                <span>
                  <IoMdPhonePortrait size={16} />
                </span>
                <span>+(123) 4567 890</span>
              </li>
            </ul>

            {/* Right: Social Icons, Language, Login/User */}
            <div className="flex justify-center items-center gap-10">
              <div className="flex justify-center items-center gap-4 text-black">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="hover:text-blue-700 transition"
                >
                  <FaFacebookF size={14} />
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="hover:text-sky-600 transition"
                >
                  <FaTwitter size={14} />
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="hover:text-blue-800 transition"
                >
                  <FaLinkedinIn size={14} />
                </a>
                <a
                  href="#"
                  aria-label="GitHub"
                  className="hover:text-slate-700 transition"
                >
                  <FaGithub size={14} />
                </a>
              </div>

              <div
                className="flex cursor-pointer text-slate-800 text-sm justify-center items-center gap-1 relative after:h-[18px] after:w-[1px] after:bg-[#afafaf] after:-right-[16px] after:absolute before:absolute before:h-[18px] before:bg-[#afafaf] before:w-[1px] before:-left-[20px] select-none"
                onClick={() => setShowLang((prev) => !prev)}
              >
                <img
                  src="/images/language.svg"
                  alt={language}
                  className="w-6 h-4 rounded-[2px] object-cover"
                />
                <span
                  className={`transition-transform duration-200 ${
                    showLang ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <IoMdArrowDropdown size={16} />
                </span>

                {showLang && (
                  <ul className="absolute top-8 right-0 rounded-sm bg-black text-white w-[100px] p-2 flex flex-col gap-2 z-50 text-xs shadow-md">
                    {["Hindi", "English"].map((lang) => (
                      <li
                        key={lang}
                        onClick={(e) => {
                          e.stopPropagation();
                          setLanguage(lang);
                          setShowLang(false);
                        }}
                        className={`hover:text-blue-300 cursor-pointer ${
                          language === lang ? "text-blue-400 font-semibold" : ""
                        }`}
                      >
                        {lang}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {user ? (
                <Link
                  to="/dashboard"
                  className="flex cursor-pointer justify-center items-center gap-2 text-sm text-black font-medium hover:text-blue-700 transition"
                >
                  <span>
                    <FaUser size={13} />
                  </span>
                  <span>Kazi Ariyan</span>
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="flex cursor-pointer justify-center items-center gap-2 text-sm text-black font-medium hover:text-blue-700 transition"
                >
                  <span>
                    <FaLock size={13} />
                  </span>
                  <span>Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header / Navbar */}
      <div className="w-full bg-white shadow-xs">
        <div className="w-[85%] lg-max:w-[90%] mx-auto">
          <div className="h-[80px] md-lg:h-[72px] flex justify-between items-center flex-wrap">
            {/* Logo + Mobile Menu Button */}
            <div className="md-lg:w-full flex justify-between items-center">
              <Link to="/" className="shrink-0">
                <img
                  src="/images/logo.svg"
                  alt="Easy Shop"
                  className="h-9 sm:h-10 w-auto"
                />
              </Link>

              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setShowSidebar(true)}
                className="justify-center items-center w-[34px] h-[34px] bg-white text-slate-700 border border-slate-400 rounded-sm cursor-pointer hidden md-lg:flex hover:bg-slate-100 transition"
              >
                <FaList size={15} />
              </button>
            </div>

            {/* Center Nav Links (Desktop) */}
            <ul className="flex md-lg:hidden justify-start items-center gap-8 text-sm font-bold uppercase">
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.to;
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={`p-2 block transition-colors hover:text-[#059473] ${
                        isActive ? "text-[#059473]" : "text-slate-700"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right Wishlist & Cart Icons (Desktop) */}
            <div className="flex md-lg:hidden justify-center items-center gap-4">
              <Link
                to="/dashboard/my-wishlist"
                aria-label="Wishlist"
                className="relative flex justify-center items-center cursor-pointer w-[36px] h-[36px] rounded-full bg-[#e2e2e2] hover:bg-slate-300 transition"
              >
                <FaHeart className="text-green-600" size={16} />
                {wishlistCount > 0 && (
                  <span className="w-[20px] h-[20px] absolute bg-red-500 rounded-full text-white text-xs font-semibold flex justify-center items-center -top-[4px] -right-[6px]">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                aria-label="Cart"
                className="relative flex justify-center items-center cursor-pointer w-[36px] h-[36px] rounded-full bg-[#e2e2e2] hover:bg-slate-300 transition"
              >
                <FaCartShopping className="text-green-600" size={16} />
                {cartCount > 0 && (
                  <span className="w-[20px] h-[20px] absolute bg-red-500 rounded-full text-white text-xs font-semibold flex justify-center items-center -top-[4px] -right-[6px]">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Sidebar Drawer */}
      <div className="hidden md-lg:block">
        {showSidebar && (
          <div
            onClick={() => setShowSidebar(false)}
            className="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-40"
          />
        )}

        <div
          className={`fixed top-0 left-0 w-[280px] h-screen bg-white z-50 overflow-y-auto py-6 px-6 shadow-xl transition-transform duration-300 ${
            showSidebar ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center mb-6">
            <Link to="/" onClick={() => setShowSidebar(false)}>
              <img src="/images/logo.svg" alt="Easy Shop" className="h-8 w-auto" />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setShowSidebar(false)}
              className="w-8 h-8 flex items-center justify-center rounded-sm text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <FaTimes size={16} />
            </button>
          </div>

          <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-200">
            <div
              className="flex cursor-pointer text-slate-800 text-sm items-center gap-1 select-none"
              onClick={() => setShowLang((prev) => !prev)}
            >
              <img
                src="/images/language.svg"
                alt={language}
                className="w-6 h-4 rounded-[2px] object-cover"
              />
              <span
                className={`transition-transform duration-200 ${
                  showLang ? "rotate-180" : "rotate-0"
                }`}
              >
                <IoMdArrowDropdown size={16} />
              </span>
            </div>

            {user ? (
              <Link
                to="/dashboard"
                onClick={() => setShowSidebar(false)}
                className="flex items-center gap-2 text-sm text-black font-medium"
              >
                <FaUser size={13} />
                <span>Kazi Ariyan</span>
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setShowSidebar(false)}
                className="flex items-center gap-2 text-sm text-black font-medium"
              >
                <FaLock size={13} />
                <span>Login</span>
              </Link>
            )}
          </div>

          {showLang && (
            <div className="flex gap-2 mb-4">
              {["Hindi", "English"].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    setLanguage(lang);
                    setShowLang(false);
                  }}
                  className={`px-3 py-1 rounded-sm text-xs border cursor-pointer ${
                    language === lang
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          )}

          <ul className="flex flex-col gap-1 text-sm font-bold uppercase mb-6">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setShowSidebar(false)}
                    className={`py-2 px-2 block rounded-sm hover:bg-slate-100 ${
                      isActive ? "text-[#059473]" : "text-slate-700"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-4 text-slate-700 mb-6">
            <a href="#" aria-label="Facebook">
              <FaFacebookF size={14} />
            </a>
            <a href="#" aria-label="Twitter">
              <FaTwitter size={14} />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn size={14} />
            </a>
            <a href="#" aria-label="GitHub">
              <FaGithub size={14} />
            </a>
          </div>

          <ul className="flex flex-col gap-3 text-sm text-slate-600">
            <li className="flex items-center gap-2">
              <MdEmail size={16} />
              <span>support@gmail.com</span>
            </li>
            <li className="flex items-center gap-2">
              <IoMdPhonePortrait size={16} />
              <span>+(123) 4567 890</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
