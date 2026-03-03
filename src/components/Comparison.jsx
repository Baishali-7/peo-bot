import React, { useState } from "react";

const ComparisonTable = () => {
  const [hoveredRow, setHoveredRow] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showDetailed, setShowDetailed] = useState(false);

  const features = [
    {
      name: "Setup Time",
      traditional: "2–4 weeks",
      peobot: "10 minutes",
      icon: <ClockSVG />,
      category: "efficiency",
      savings: "99% faster",
      detail: "Instant onboarding with automated workflows",
    },
    {
      name: "Pricing Transparency",
      traditional: "Hidden fees common",
      peobot: "Fully transparent",
      icon: <DollarSVG />,
      category: "cost",
      savings: "No surprises",
      detail: "Clear pricing with no hidden costs",
    },
    {
      name: "Automation Level",
      traditional: "Partial",
      peobot: "End-to-end AI",
      icon: <ZapSVG />,
      category: "technology",
      savings: "Full automation",
      detail: "AI-powered from onboarding to payroll",
    },
    {
      name: "Compliance Monitoring",
      traditional: "Manual audits",
      peobot: "Real-time automated",
      icon: <ShieldSVG />,
      category: "compliance",
      savings: "24/7 monitoring",
      detail: "Continuous compliance checks and alerts",
    },
    {
      name: "Dashboard Experience",
      traditional: "Outdated UIs",
      peobot: "Modern & intuitive",
      icon: <LayoutSVG />,
      category: "usability",
      savings: "Better UX",
      detail: "Clean, intuitive interface with real-time updates",
    },
  ];

  const categories = [
    { id: "all", name: "All Features", count: features.length },
    { id: "efficiency", name: "Efficiency", count: 1 },
    { id: "cost", name: "Cost", count: 1 },
    { id: "technology", name: "Technology", count: 1 },
    { id: "compliance", name: "Compliance", count: 1 },
    { id: "usability", name: "Usability", count: 1 },
  ];

  const filteredFeatures =
    selectedCategory === "all"
      ? features
      : features.filter((f) => f.category === selectedCategory);

  return (
    <section
      className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
      id="comparison"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-40 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-40 left-0 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full mb-4">
            <svg
              className="w-5 h-5 text-blue-600 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-sm font-semibold text-blue-600">
              Why Choose Us
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            PEO
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              .bot
            </span>{" "}
            vs Traditional
          </h2>

          <p className="text-xl text-gray-600">
            See how our AI-powered platform outperforms traditional PEO
            providers
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === cat.id
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {cat.name}
              <span
                className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
                  selectedCategory === cat.id
                    ? "bg-white/20 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Toggle detailed view */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setShowDetailed(!showDetailed)}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
          >
            <span>{showDetailed ? "Show less" : "Show detailed view"}</span>
            <svg
              className={`w-4 h-4 transition-transform ${
                showDetailed ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
            <div className="col-span-5 p-6">
              <span className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                Feature
              </span>
            </div>
            <div className="col-span-3 p-6 text-center">
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                Traditional PEO
              </span>
            </div>
            <div className="col-span-4 p-6 text-center">
              <div className="inline-flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent uppercase tracking-wider">
                  PEO.bot
                </span>
              </div>
            </div>
          </div>

          {/* Table Rows */}
          {filteredFeatures.map((feature, index) => (
            <div
              key={index}
              className="relative group"
              onMouseEnter={() => setHoveredRow(index)}
              onMouseLeave={() => setHoveredRow(null)}
            >
              {/* Main row */}
              <div
                className={`grid grid-cols-12 transition-all duration-300 ${
                  hoveredRow === index
                    ? "bg-gradient-to-r from-blue-50 to-indigo-50 scale-[1.02] shadow-lg z-10 relative"
                    : index % 2 === 0
                    ? "bg-white"
                    : "bg-gray-50/50"
                }`}
              >
                {/* Feature column */}
                <div className="col-span-5 p-6">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        hoveredRow === index
                          ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {feature.icon}
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">
                        {feature.name}
                      </span>
                      {showDetailed && (
                        <p className="text-xs text-gray-500 mt-1">
                          {feature.detail}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Traditional PEO column */}
                <div className="col-span-3 p-6">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-red-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-600">{feature.traditional}</span>
                  </div>
                </div>

                {/* PEO.bot column */}
                <div className="col-span-4 p-6">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-green-500"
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
                    </div>
                    <span className="font-semibold text-gray-900">
                      {feature.peobot}
                    </span>
                  </div>
                </div>
              </div>

              {/* Savings badge (appears on hover) */}
              {hoveredRow === index && (
                <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 z-20 animate-bounce">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                    {feature.savings}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Summary row */}
          <div className="grid grid-cols-12 bg-gradient-to-r from-blue-600 to-indigo-600 p-6">
            <div className="col-span-5">
              <p className="text-white font-semibold">Overall Advantage</p>
            </div>
            <div className="col-span-3 text-center">
              <p className="text-blue-100">Limited automation</p>
            </div>
            <div className="col-span-4 text-center">
              <p className="text-white font-bold text-lg">Full AI Automation</p>
            </div>
          </div>
        </div>

        {/* Key Benefits Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {/* Benefit Card 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-blue-600"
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
            </div>
            <h4 className="font-bold text-gray-900 mb-2">80% Faster Setup</h4>
            <p className="text-sm text-gray-600">
              Get started in minutes instead of weeks with our automated
              onboarding
            </p>
          </div>

          {/* Benefit Card 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h4 className="font-bold text-gray-900 mb-2">60% Cost Savings</h4>
            <p className="text-sm text-gray-600">
              Reduce HR administrative costs with AI-powered automation
            </p>
          </div>

          {/* Benefit Card 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h4 className="font-bold text-gray-900 mb-2">99.9% Compliance</h4>
            <p className="text-sm text-gray-600">
              Real-time monitoring ensures you're always audit-ready
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <button className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
            <span>See the Difference Yourself</span>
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
          <p className="text-sm text-gray-500 mt-4">
            Join 500+ companies that have switched to automated PEO
          </p>
        </div>
      </div>
    </section>
  );
};

// SVG Icon Components
const ClockSVG = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const DollarSVG = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const ZapSVG = () => (
  <svg
    className="w-5 h-5"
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

const ShieldSVG = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);

const LayoutSVG = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
    />
  </svg>
);

export default ComparisonTable;
