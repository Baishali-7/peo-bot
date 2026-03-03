import React, { useState } from "react";

const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      text: "Payroll processed successfully",
      time: "2 min ago",
      type: "success",
    },
    { id: 2, text: "New employee onboarded", time: "1 hour ago", type: "info" },
    {
      id: 3,
      text: "Compliance check completed",
      time: "3 hours ago",
      type: "success",
    },
  ]);

  // Platform summary data
  const platformMetrics = {
    totalEmployees: 1250,
    activeCompanies: 48,
    payrollProcessed: "$2.4M",
    avgTimeSaved: "15.5",
    complianceRate: 99.2,
    satisfactionScore: 4.8,
  };

  // Location data
  const locations = [
    { region: "Northeast", companies: 12, employees: 320, active: true },
    { region: "Southeast", companies: 8, employees: 210, active: true },
    { region: "Midwest", companies: 10, employees: 280, active: true },
    { region: "Southwest", companies: 7, employees: 190, active: true },
    { region: "West Coast", companies: 11, employees: 250, active: true },
  ];

  // Competitive analysis data
  const competitors = [
    { name: "Your PEO", cost: 45, time: 2, compliance: 98, satisfaction: 4.8 },
    {
      name: "Traditional PEO",
      cost: 100,
      time: 15,
      compliance: 85,
      satisfaction: 3.5,
    },
    {
      name: "In-House HR",
      cost: 150,
      time: 25,
      compliance: 70,
      satisfaction: 3.2,
    },
    {
      name: "Competitor A",
      cost: 85,
      time: 10,
      compliance: 88,
      satisfaction: 3.8,
    },
  ];

  return (
    <>
      <section
        className="relative py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden"
        id="dashboard"
      >
        {/* Background pattern */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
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
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              <span className="text-sm font-semibold text-blue-600">
                Live Platform Overview
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              PEO Platform{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Dashboard
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-time overview of our automated PEO platform's performance,
              coverage, and impact
            </p>
          </div>

          {/* Period selector */}
          <div className="flex justify-end mb-6">
            <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
              {["week", "month", "quarter", "year"].map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                    selectedPeriod === period
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Platform Summary - Core Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Total Employees */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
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
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-600 rounded-full">
                  +12.5% vs last {selectedPeriod}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-1">Total Employees</p>
              <p className="text-3xl font-bold text-gray-900">
                {platformMetrics.totalEmployees.toLocaleString()}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Across {platformMetrics.activeCompanies} active companies
              </p>
            </div>

            {/* Payroll Processed */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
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
                <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-600 rounded-full">
                  On track
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-1">Payroll Processed</p>
              <p className="text-3xl font-bold text-gray-900">
                {platformMetrics.payrollProcessed}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                This {selectedPeriod}
              </p>
            </div>

            {/* Time Saved */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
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
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-orange-100 text-orange-600 rounded-full">
                  Avg. savings
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-1">
                Time Saved (hours/month)
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {platformMetrics.avgTimeSaved} hrs
              </p>
              <p className="text-xs text-gray-400 mt-2">Per company average</p>
            </div>

            {/* Compliance Rate */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-red-600"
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
                <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-600 rounded-full">
                  Top tier
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-1">Compliance Rate</p>
              <p className="text-3xl font-bold text-gray-900">
                {platformMetrics.complianceRate}%
              </p>
              <p className="text-xs text-gray-400 mt-2">Audit-free companies</p>
            </div>

            {/* Satisfaction Score */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-yellow-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-600 rounded-full">
                  +0.3 vs last {selectedPeriod}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-1">Satisfaction Score</p>
              <p className="text-3xl font-bold text-gray-900">
                {platformMetrics.satisfactionScore}/5.0
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Based on 1,240+ reviews
              </p>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-6 text-white">
              <h3 className="font-semibold mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full px-3 py-2 bg-white/20 rounded-lg text-sm hover:bg-white/30 transition-colors text-left">
                  Run payroll report
                </button>
                <button className="w-full px-3 py-2 bg-white/20 rounded-lg text-sm hover:bg-white/30 transition-colors text-left">
                  Onboard new employee
                </button>
                <button className="w-full px-3 py-2 bg-white/20 rounded-lg text-sm hover:bg-white/30 transition-colors text-left">
                  View compliance status
                </button>
              </div>
            </div>
          </div>

          {/* Two column layout for Locations and Competitive Analysis */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* Locations & Infrastructure */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  Locations & Infrastructure
                </h3>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="px-3 py-1 border border-gray-200 rounded-lg text-sm"
                >
                  <option value="all">All Regions</option>
                  <option value="northeast">Northeast</option>
                  <option value="southeast">Southeast</option>
                  <option value="midwest">Midwest</option>
                  <option value="southwest">Southwest</option>
                  <option value="west">West Coast</option>
                </select>
              </div>

              {/* Map visualization (simplified) */}
              <div className="relative h-48 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl mb-6 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-3 gap-4 p-4 w-full">
                    {locations.map((loc, i) => (
                      <div key={i} className="text-center">
                        <div
                          className={`w-3 h-3 mx-auto rounded-full mb-1 ${
                            loc.active
                              ? "bg-green-500 animate-pulse"
                              : "bg-gray-300"
                          }`}
                        ></div>
                        <p className="text-xs font-medium text-gray-600">
                          {loc.region}
                        </p>
                        <p className="text-xs text-gray-500">
                          {loc.companies} co.
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Dotted lines for visual effect */}
                <svg
                  className="absolute inset-0 w-full h-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="20%"
                    y1="30%"
                    x2="50%"
                    y2="60%"
                    stroke="#3B82F6"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    opacity="0.3"
                  />
                  <line
                    x1="50%"
                    y1="60%"
                    x2="80%"
                    y2="40%"
                    stroke="#3B82F6"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    opacity="0.3"
                  />
                </svg>
              </div>

              {/* Locations list */}
              <div className="space-y-3">
                {locations.map((loc, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          loc.active ? "bg-green-500" : "bg-gray-300"
                        }`}
                      ></div>
                      <span className="font-medium text-gray-900">
                        {loc.region}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">
                        {loc.companies} companies
                      </span>
                      <span className="text-gray-600">
                        {loc.employees} employees
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-4 bg-blue-50 rounded-xl">
                <p className="text-sm text-blue-800">
                  <span className="font-semibold">Infrastructure Status:</span>{" "}
                  All systems operational across{" "}
                  {locations.filter((l) => l.active).length} regions
                </p>
              </div>
            </div>

            {/* Competitive Analysis */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Competitive Analysis
              </h3>

              {/* Chart visualization */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2 text-sm text-gray-600">
                  <span>Cost Efficiency</span>
                  <span>Time Saved</span>
                  <span>Compliance</span>
                </div>

                {competitors.map((comp, index) => (
                  <div key={index} className="mb-4">
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-sm font-medium ${
                          comp.name === "Your PEO"
                            ? "text-blue-600"
                            : "text-gray-700"
                        }`}
                      >
                        {comp.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        Score: {comp.satisfaction}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {/* Cost bar */}
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            comp.name === "Your PEO"
                              ? "bg-gradient-to-r from-green-400 to-green-500"
                              : "bg-blue-500"
                          }`}
                          style={{ width: `${100 - comp.cost}%` }}
                        ></div>
                      </div>
                      {/* Time bar */}
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            comp.name === "Your PEO"
                              ? "bg-gradient-to-r from-blue-400 to-blue-500"
                              : "bg-blue-500"
                          }`}
                          style={{ width: `${(25 - comp.time) * 4}%` }}
                        ></div>
                      </div>
                      {/* Compliance bar */}
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            comp.name === "Your PEO"
                              ? "bg-gradient-to-r from-purple-400 to-purple-500"
                              : "bg-blue-500"
                          }`}
                          style={{ width: `${comp.compliance}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Savings highlight */}
              <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl mb-4">
                <p className="text-sm text-gray-700">
                  <span className="font-bold text-green-600">
                    55-70% cost savings
                  </span>{" "}
                  compared to traditional PEO providers
                </p>
              </div>

              {/* Key differentiators */}
              <div className="grid grid-cols-2 gap-3" id="contact">
                <div className="p-3 bg-gray-50 rounded-xl">
                  <svg
                    className="w-5 h-5 text-green-500 mb-2"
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
                  <p className="text-xs font-medium text-gray-700">
                    AI-powered automation
                  </p>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                  <svg
                    className="w-5 h-5 text-blue-500 mb-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  <p className="text-xs font-medium text-gray-700">
                    99.9% compliance rate
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information & Demo Request */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Left side - Contact info */}
              <div className="p-8 lg:p-10 text-white">
                <h3 className="text-2xl font-bold mb-4">
                  Ready to automate your HR?
                </h3>
                <p className="text-blue-100 mb-6">
                  See how our automated PEO solution can simplify your HR and
                  empower your business.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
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
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-blue-200">Email us</p>
                      <p className="font-semibold">sales@peo.bot</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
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
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-blue-200">Call us</p>
                      <p className="font-semibold">1-800-PEO-BOT1</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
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
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-blue-200">Visit us</p>
                      <p className="font-semibold">
                        123 Automation Way, SF, CA 94105
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social proof */}
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-white/30 border-2 border-white"
                      ></div>
                    ))}
                  </div>
                  <p className="text-sm text-blue-200">
                    <span className="font-semibold text-white">500+</span>{" "}
                    companies joined this month
                  </p>
                </div>
              </div>

              {/* Right side - Demo request form */}
              <div className="p-8 lg:p-10 bg-white">
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  Request a Demo
                </h4>
                <form className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Work Email"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Company Name"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition">
                      <option>Employee Count</option>
                      <option>1-10</option>
                      <option>11-50</option>
                      <option>51-200</option>
                      <option>201+</option>
                    </select>
                  </div>
                  <button className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
                    Schedule Demo
                  </button>
                  <p className="text-xs text-center text-gray-500">
                    By submitting, you agree to our Terms and Privacy Policy
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Animation keyframes */}
        <style jsx>{`
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          .animate-slideIn {
            animation: slideIn 0.3s ease-out;
          }
        `}</style>
      </section>
    </>
  );
};

export default Dashboard;
