import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  FaCheck,
  FaClock,
  FaEdit,
  FaHeadset,
  FaStore,
  FaSyncAlt,
} from "react-icons/fa";
import { toast } from "react-hot-toast";
import { getUserInfo } from "../../store/reducer/authReducer";

const VERIFICATION_STEPS = [
  {
    id: "created",
    stepLabel: "Step 1 · Completed",
    title: "Account Created",
    status: "completed",
    detailTitle: "Account Created:",
    detailText:
      "Your seller credentials and email have been registered and secured.",
  },
  {
    id: "review",
    stepLabel: "Step 2 · In Progress",
    title: "Admin Review",
    status: "active",
    detailTitle: "Admin Review:",
    detailText:
      "Our verification team is checking your seller registration and store profile. You'll gain access as soon as your account is approved.",
  },
  {
    id: "selling",
    stepLabel: "Step 3 · Upcoming",
    title: "Start Selling",
    status: "upcoming",
    detailTitle: "Start Selling:",
    detailText:
      "Once approved, you'll unlock product listings, order management, payouts, and live store analytics.",
  },
];

export default function AccountPending() {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const [selectedStep, setSelectedStep] = useState("review");
  const [statusLabel, setStatusLabel] = useState("Check status");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const activeStepInfo =
    VERIFICATION_STEPS.find((step) => step.id === selectedStep) ||
    VERIFICATION_STEPS[1];

  const hasShopInfo = Boolean(userInfo?.shopInfo?.shopName);
  const hasPhoto = Boolean(userInfo?.image);

  const prepTasks = [
    {
      id: "shop",
      title: "Complete your shop details",
      description:
        "Add your store name, division, and district so verification moves faster.",
      done: hasShopInfo,
    },
    {
      id: "photo",
      title: "Upload a profile photo",
      description:
        "Give your seller profile a recognizable avatar before your storefront goes live.",
      done: hasPhoto,
    },
  ];

  const completedCount = prepTasks.filter((task) => task.done).length;
  const progressPercent = (completedCount / prepTasks.length) * 100;

  const handleRefreshStatus = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    setStatusLabel("Checking...");
    try {
      const latest = await dispatch(getUserInfo()).unwrap();
      const normalized = String(latest?.status || "").toLowerCase();

      if (normalized === "active") {
        toast.success("Your seller account is now approved!");
      } else if (normalized === "deactive") {
        toast.error("Your seller account has been deactivated.");
        setStatusLabel("Account deactivated");
      } else {
        toast("Still pending admin review", {
          icon: "⏳",
          style: {
            background: "#FEF3C7",
            color: "#92400E",
            border: "1px solid #F59E0B",
          },
        });
        setStatusLabel("Checked just now");
      }
    } catch {
      toast.error("Unable to check account status right now.");
      setStatusLabel("Check failed");
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <section
      aria-labelledby="account-pending-heading"
      className="w-full px-2 pb-2"
    >
      <div className="w-full flex flex-col bg-white rounded-xl border border-slate-200/90 shadow-[0_20px_50px_-12px_rgba(37,99,235,0.14),0_4px_16px_-4px_rgba(15,23,42,0.06)] overflow-y-auto">
        {/* Top Gradient Banner */}
        <div className="relative overflow-hidden bg-linear-to-br from-[#1D4ED8] via-[#2563EB] to-[#7B7FE8] px-5 py-3.5 sm:px-6 sm:py-4 text-white shrink-0">
          <div
            className="pointer-events-none absolute -top-16 -right-12 h-56 w-56 rounded-full bg-white/15 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-[#C7C9F5]/20 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-semibold tracking-wider text-amber-950 uppercase ring-1 ring-[#F59E0B]/35 shadow-xs">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]" />
                  </span>
                  <FaClock
                    className="w-3.5 h-3.5 text-[#D97706] shrink-0"
                    aria-hidden="true"
                  />
                  VERIFICATION PENDING
                </span>

                <span className="inline-flex items-center rounded-full bg-white/15 backdrop-blur-xs px-2.5 py-1 text-xs font-medium text-blue-50 ring-1 ring-white/25">
                  Est. 12–24 hrs
                </span>
              </div>

              <h1
                id="account-pending-heading"
                className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-white leading-tight drop-shadow-xs"
              >
                Your Seller Account Is Under Review
              </h1>

              <p className="mt-1 text-xs text-blue-50/90 leading-relaxed max-w-2xl">
                Thanks for joining our marketplace! Our admin team is reviewing
                your store details and will activate your dashboard shortly.
              </p>
            </div>

            {/* Inline SVG Verification Illustration */}
            <div
              className="shrink-0 self-center md:self-auto group"
              aria-hidden="true"
            >
              <svg
                className="w-24 h-20 sm:w-28 sm:h-24 drop-shadow-md transition-transform duration-300 group-hover:-translate-y-1"
                viewBox="0 0 160 140"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="cardHeaderGrad"
                    x1="28"
                    y1="22"
                    x2="122"
                    y2="46"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#DBEAFE" />
                    <stop offset="1" stopColor="#E0E7FF" />
                  </linearGradient>
                  <linearGradient
                    id="amberBadgeGrad"
                    x1="103"
                    y1="87"
                    x2="133"
                    y2="117"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FBBF24" />
                    <stop offset="1" stopColor="#D97706" />
                  </linearGradient>
                </defs>
                <circle cx="78" cy="70" r="56" fill="white" fillOpacity="0.14" />
                <circle
                  cx="78"
                  cy="70"
                  r="44"
                  stroke="white"
                  strokeOpacity="0.18"
                  strokeDasharray="4 4"
                />
                <rect x="28" y="22" width="94" height="96" rx="10" fill="white" />
                <rect
                  x="28"
                  y="22"
                  width="94"
                  height="24"
                  rx="10"
                  fill="url(#cardHeaderGrad)"
                />
                <rect
                  x="28"
                  y="36"
                  width="94"
                  height="10"
                  fill="url(#cardHeaderGrad)"
                />
                <circle cx="42" cy="34" r="3" fill="#2563EB" />
                <circle cx="52" cy="34" r="3" fill="#7B7FE8" />
                <rect x="64" y="31" width="44" height="6" rx="3" fill="#C7D2FE" />
                <rect
                  x="40"
                  y="56"
                  width="24"
                  height="24"
                  rx="6"
                  fill="#EFF6FF"
                  stroke="#BFDBFE"
                  strokeWidth="1.5"
                />
                <path d="M46 64H58L59.5 68.5H44.5L46 64Z" fill="#2563EB" />
                <rect
                  x="46.5"
                  y="68.5"
                  width="11"
                  height="6.5"
                  rx="1"
                  fill="#60A5FA"
                />
                <rect x="72" y="58" width="38" height="6" rx="3" fill="#CBD5E1" />
                <rect x="72" y="70" width="28" height="5" rx="2.5" fill="#E2E8F0" />
                <circle cx="44" cy="94" r="4" fill="#2563EB" />
                <path
                  d="M42.2 94L43.5 95.3L46 92.8"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="54" y="91.5" width="44" height="5" rx="2.5" fill="#CBD5E1" />
                <circle
                  cx="44"
                  cy="107"
                  r="4"
                  fill="#FEF3C7"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                />
                <rect x="54" y="104.5" width="32" height="5" rx="2.5" fill="#E2E8F0" />
                <circle
                  cx="118"
                  cy="102"
                  r="22"
                  fill="#FEF3C7"
                  stroke="white"
                  strokeWidth="3"
                />
                <circle cx="118" cy="102" r="15" fill="url(#amberBadgeGrad)" />
                <path
                  d="M118 94.5V102.5L123.5 105.5"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Clean White Body Section */}
        <div className="p-3.5 sm:p-4 flex flex-col gap-3 bg-white">
          {/* Interactive 3-Step Verification Progress Tracker */}
          <div aria-label="Verification progress">
            <div className="flex items-center justify-between mb-1.5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Verification Timeline
              </h2>
              <span className="text-xs text-slate-400">
                Click a step for details
              </span>
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
              role="tablist"
              aria-label="Verification steps"
            >
              {VERIFICATION_STEPS.map((step) => {
                const isCompleted = step.status === "completed";
                const isActive = step.status === "active";
                const isSelected = selectedStep === step.id;

                const ringClass = isSelected
                  ? isCompleted
                    ? "ring-2 ring-[#2563EB]/30"
                    : isActive
                      ? "ring-2 ring-[#F59E0B]/35"
                      : "ring-2 ring-slate-400/35"
                  : "";

                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedStep(step.id)}
                    className={`text-left relative flex items-start sm:flex-col sm:items-center sm:text-center gap-2.5 sm:gap-1.5 rounded-lg border p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                      isCompleted
                        ? "border-blue-100 bg-linear-to-b from-blue-50/70 to-white"
                        : isActive
                          ? "border-amber-300 bg-linear-to-b from-[#FEF3C7]/75 to-[#FEF3C7]/25 shadow-xs"
                          : "border-slate-200 bg-linear-to-b from-slate-50 to-white"
                    } ${ringClass}`}
                  >
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                        isCompleted
                          ? "bg-linear-to-br from-[#2563EB] to-[#4F46E5] text-white shadow-xs"
                          : isActive
                            ? "bg-[#FEF3C7] text-[#D97706] ring-2 ring-[#F59E0B]/50"
                            : "bg-slate-200/80 text-[#94A3B8]"
                      }`}
                    >
                      {isCompleted && (
                        <FaCheck className="w-4 h-4" aria-hidden="true" />
                      )}
                      {isActive && (
                        <FaClock className="w-4 h-4" aria-hidden="true" />
                      )}
                      {!isCompleted && !isActive && (
                        <FaStore className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>

                    <div>
                      <p
                        className={`text-xs font-semibold uppercase tracking-wider ${
                          isCompleted
                            ? "text-[#2563EB]"
                            : isActive
                              ? "text-amber-800"
                              : "text-slate-400"
                        }`}
                      >
                        {step.stepLabel}
                      </p>
                      <p
                        className={`mt-0.5 text-sm font-semibold ${
                          isCompleted || isActive
                            ? "text-[#1E1E2F]"
                            : "text-slate-500"
                        }`}
                      >
                        {step.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Contextual Step Detail Strip */}
            <div
              role="tabpanel"
              className={`mt-2 rounded-lg border px-3 py-2 text-xs text-slate-700 transition-colors duration-200 ${
                activeStepInfo.status === "completed"
                  ? "border-blue-200/80 bg-blue-50/50"
                  : activeStepInfo.status === "active"
                    ? "border-amber-200/80 bg-[#FEF3C7]/30"
                    : "border-slate-200 bg-slate-50"
              }`}
            >
              <span
                className={`font-semibold ${
                  activeStepInfo.status === "completed"
                    ? "text-[#1D4ED8]"
                    : activeStepInfo.status === "active"
                      ? "text-amber-900"
                      : "text-slate-800"
                }`}
              >
                {activeStepInfo.detailTitle}
              </span>{" "}
              <span>{activeStepInfo.detailText}</span>
            </div>
          </div>

          {/* Live "While you wait" Readiness Checklist (synced from Redux userInfo) */}
          <div className="rounded-lg border border-slate-200 bg-linear-to-b from-slate-50/90 to-white p-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xs font-semibold text-[#1E1E2F]">
                While you wait
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500">
                  {completedCount} of {prepTasks.length} ready
                </span>
                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-[#2563EB] to-[#7B7FE8] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-2 space-y-1.5">
              {prepTasks.map((task) => (
                <Link
                  key={task.id}
                  to="../seller-profile"
                  className="w-full text-left flex items-center gap-2.5 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs text-slate-600 transition-all duration-150 hover:border-blue-200 hover:bg-blue-50/30"
                >
                  <span
                    className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                      task.done
                        ? "border-[#2563EB] bg-[#2563EB] text-white"
                        : "border-slate-300 bg-white text-transparent"
                    }`}
                  >
                    <FaCheck className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span
                      className={`font-medium ${
                        task.done
                          ? "line-through text-slate-400"
                          : "text-[#1E1E2F]"
                      }`}
                    >
                      {task.title}
                    </span>
                    <span className="text-slate-500">
                      {" "}
                      — {task.description}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Action Buttons & Live Status Refresh */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                to="../seller-profile"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#2563EB] to-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all duration-200 hover:from-[#1D4ED8] hover:to-[#4338CA] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <FaEdit
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                Complete Your Profile
              </Link>

              <Link
                to="../chat-support"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E293B] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-slate-900 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E293B]"
              >
                <FaHeadset
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                Contact Support
              </Link>
            </div>

            <button
              type="button"
              onClick={handleRefreshStatus}
              disabled={isRefreshing}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#1E1E2F] cursor-pointer disabled:opacity-60"
            >
              <FaSyncAlt
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-500 ${
                  isRefreshing ? "animate-spin" : ""
                }`}
                aria-hidden="true"
              />
              <span>{statusLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
