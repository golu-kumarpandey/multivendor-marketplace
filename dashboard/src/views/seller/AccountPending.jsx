import { Link } from "react-router-dom";
import { FaClock, FaHeadset, FaUserEdit } from "react-icons/fa";

const AccountPending = () => (
  <section className="px-2 pb-2 w-full">
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden max-w-3xl mx-auto">
      {/* Banner Header */}
      <div className="bg-linear-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left text-white space-y-2">
          <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full">
            <FaClock /> Verification Pending
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
            Your Seller Account Is Under Review
          </h1>
          <p className="text-amber-50 text-sm max-w-md">
            Thank you for registering! Our admin team is reviewing your account
            details and will activate your dashboard shortly.
          </p>
        </div>

        {/* Crisp Inline SVG Banner Illustration */}
        <div className="shrink-0">
          <svg
            width="148"
            height="120"
            viewBox="0 0 148 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Account pending review illustration"
          >
            <rect
              x="14"
              y="22"
              width="120"
              height="82"
              rx="12"
              fill="#FFFFFF"
              fillOpacity="0.18"
            />
            <rect
              x="24"
              y="32"
              width="100"
              height="62"
              rx="8"
              fill="#FFFFFF"
            />
            <rect x="34" y="44" width="44" height="6" rx="3" fill="#CBD5E1" />
            <rect x="34" y="56" width="60" height="5" rx="2.5" fill="#E2E8F0" />
            <rect x="34" y="66" width="52" height="5" rx="2.5" fill="#E2E8F0" />
            <rect x="34" y="78" width="32" height="7" rx="3.5" fill="#FDE68A" />
            <circle cx="112" cy="36" r="22" fill="#FEF3C7" />
            <circle cx="112" cy="36" r="17" fill="#F59E0B" />
            <path
              d="M112 27V36.5L118 40"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Body & Next Steps */}
      <div className="p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="bg-slate-50 border border-slate-200 rounded-md p-3">
            <p className="font-semibold text-slate-800">1. Account Created</p>
            <p className="text-slate-500 text-xs mt-1">
              Your seller registration has been received.
            </p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-md p-3">
            <p className="font-semibold text-amber-800">2. Admin Review</p>
            <p className="text-amber-700 text-xs mt-1">
              Currently waiting for admin approval.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-md p-3">
            <p className="font-semibold text-slate-800">3. Dashboard Live</p>
            <p className="text-slate-500 text-xs mt-1">
              Add products &amp; start selling once approved.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            to="../seller-profile"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md transition"
          >
            <FaUserEdit /> Complete Your Profile
          </Link>
          <Link
            to="../chat-support"
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-md transition"
          >
            <FaHeadset /> Contact Support
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default AccountPending;
