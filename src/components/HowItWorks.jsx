import React, { useState } from "react";

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredStep, setHoveredStep] = useState(null);
  const [showDemo, setShowDemo] = useState(false);

  const steps = [
    {
      icon: <UserPlusSVG />,
      title: "Add Employee",
      desc: "Quick onboarding with smart forms that auto-populate and validate.",
      demo: "Fill employee details once, AI auto-completes the rest",
      stats: "3 mins avg. onboarding time",
    },
    {
      icon: <HeartSVG />,
      title: "Select Benefits",
      desc: "Choose from pre-configured benefit packages or customize your own.",
      demo: "Compare plans side-by-side with AI recommendations",
      stats: "85% employee satisfaction",
    },
    {
      icon: <FileTextSVG />,
      title: "Auto-Generate Contracts",
      desc: "Compliant employment contracts generated instantly with e-signature.",
      demo: "Legal-approved templates, e-sign in 2 clicks",
      stats: "5 min contract turnaround",
    },
    {
      icon: <ZapSVG />,
      title: "Payroll Runs Automatically",
      desc: "Set it and forget it — payroll processes on schedule with full compliance.",
      demo: "Automated tax filings, direct deposits, and compliance checks",
      stats: "100% payroll accuracy",
    },
  ];

  return (
    <section
      className="relative py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden"
      id="work"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
      </div>

      {/* Connecting lines (visible on large screens) */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-0.5 hidden lg:block">
        <div className="relative w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-300 to-transparent animate-pulse"></div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with interactive elements */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-full mb-6 border border-blue-100">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Simple 4-Step Process
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How{" "}
            <span className="relative">
              <span className="relative z-10 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                It Works
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,5 Q25,0 50,5 T100,5"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  fill="none"
                />
                <defs>
                  <linearGradient
                    id="gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>

          <p className="text-xl text-gray-600">
            Four intelligent steps to fully automated HR management
          </p>

          {/* Interactive toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setShowDemo(!showDemo)}
              className="group relative inline-flex items-center px-6 py-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
            >
              <span
                className={`w-3 h-3 rounded-full mr-2 ${
                  showDemo ? "bg-green-500" : "bg-gray-300"
                }`}
              ></span>
              <span className="text-sm font-medium text-gray-700">
                Show Live Demo
              </span>
              <svg
                className="ml-2 w-4 h-4 text-gray-500 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid lg:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group"
              onMouseEnter={() => setHoveredStep(index)}
              onMouseLeave={() => setHoveredStep(null)}
              onClick={() => setActiveStep(index)}
            >
              {/* Step connector line */}
              {index < steps.length - 1 && (
                <div className="absolute top-24 -right-4 w-8 h-0.5 hidden lg:block">
                  <div
                    className={`h-full bg-gradient-to-r from-blue-400 to-indigo-400 transition-all duration-500 ${
                      hoveredStep === index
                        ? "w-full opacity-100"
                        : "w-0 opacity-0"
                    }`}
                  ></div>
                </div>
              )}

              {/* Main card */}
              <div
                className={`relative p-8 rounded-2xl bg-white border-2 transition-all duration-500 cursor-pointer
                ${
                  activeStep === index
                    ? "border-blue-500 shadow-2xl scale-105 z-10"
                    : "border-gray-100 shadow-lg hover:shadow-xl hover:border-blue-200"
                }
                ${hoveredStep === index ? "transform -translate-y-2" : ""}
              `}
              >
                {/* Step number badge */}
                <div
                  className={`absolute -top-3 -left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white
                  ${
                    activeStep === index
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 animate-bounce"
                      : "bg-gray-200 text-gray-600 group-hover:bg-blue-500 group-hover:text-white"
                  } transition-all duration-300`}
                >
                  {index + 1}
                </div>

                {/* Icon container with animation */}
                <div
                  className={`relative mb-6 transition-all duration-500
                  ${hoveredStep === index ? "transform scale-110 rotate-3" : ""}
                `}
                >
                  <div
                    className={`w-16 h-16 rounded-xl flex items-center justify-center transition-all duration-300
                    ${
                      activeStep === index
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                        : "bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 group-hover:from-blue-100 group-hover:to-indigo-100"
                    }`}
                  >
                    <div
                      className={`transition-transform duration-300 ${
                        hoveredStep === index ? "animate-pulse" : ""
                      }`}
                    >
                      {step.icon}
                    </div>
                  </div>

                  {/* Ripple effect on hover */}
                  {hoveredStep === index && (
                    <span className="absolute inset-0 rounded-xl animate-ping bg-blue-400 opacity-20"></span>
                  )}
                </div>

                {/* Title */}
                <h3
                  className={`text-xl font-bold mb-2 transition-colors duration-300
                  ${activeStep === index ? "text-blue-600" : "text-gray-900"}
                `}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {step.desc}
                </p>

                {/* Interactive demo section */}
                <div
                  className={`overflow-hidden transition-all duration-500
                  ${
                    showDemo || activeStep === index
                      ? "max-h-40 opacity-100 mt-4"
                      : "max-h-0 opacity-0"
                  }
                `}
                >
                  <div className="pt-4 border-t-2 border-dashed border-gray-100">
                    <div className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                      <div>
                        <p className="text-xs text-blue-600 font-medium">
                          Live Demo
                        </p>
                        <p className="text-xs text-gray-600">{step.demo}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats badge */}
                <div
                  className={`absolute top-3 right-3 transition-all duration-300
                  ${
                    hoveredStep === index
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-90"
                  }
                `}
                >
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    <svg
                      className="w-3 h-3 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {step.stats}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive progress bar */}
        <div className="max-w-2xl mx-auto mt-16">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Overall Progress
            </span>
            <span className="text-sm font-medium text-blue-600">
              {Math.round((activeStep + 1) * 25)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-500"
              style={{ width: `${(activeStep + 1) * 25}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            Click on any step to see detailed information
          </p>
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <button className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
            <span>Start Your Free Trial</span>
            <svg
              className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

// SVG Icons components
const UserPlusSVG = () => (
  <svg
    className="w-7 h-7"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
    />
  </svg>
);

const HeartSVG = () => (
  <svg
    className="w-7 h-7"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
    />
  </svg>
);

const FileTextSVG = () => (
  <svg
    className="w-7 h-7"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

const ZapSVG = () => (
  <svg
    className="w-7 h-7"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M13 10V3L4 14h7v7l9-11h-7z"
    />
  </svg>
);

export default HowItWorks;
