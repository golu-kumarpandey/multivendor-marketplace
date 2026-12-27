import { useState } from "react";
import { Link } from "react-router-dom";
import { MdEmail } from "react-icons/md";
import { IoMdPhonePortrait, IoMdArrowDropdown } from "react-icons/io";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
  FaUser,
  FaLock,
} from "react-icons/fa";

const Header = () => {
  const user = true;
  const [showLang, setShowLang] = useState(false);
  const [language, setLanguage] = useState("English");

  return (
    <div className="w-full bg-white">
      {/* Header Top Bar */}
      <div className="header-top bg-[#caddff] md-lg:hidden">
        <div className="w-[85%] lg:w-[90%] mx-auto">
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
                <a href="#" aria-label="Facebook" className="hover:text-blue-700 transition">
                  <FaFacebookF size={14} />
                </a>
                <a href="#" aria-label="Twitter" className="hover:text-sky-600 transition">
                  <FaTwitter size={14} />
                </a>
                <a href="#" aria-label="LinkedIn" className="hover:text-blue-800 transition">
                  <FaLinkedinIn size={14} />
                </a>
                <a href="#" aria-label="GitHub" className="hover:text-slate-700 transition">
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
    </div>
  );
};

export default Header;
