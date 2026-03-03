import React, { useState, useMemo } from "react";

const SavingsCalculator = () => {
  const [employees, setEmployees] = useState(10);
  const [avgSalary, setAvgSalary] = useState(55000);
  const [hrCost, setHrCost] = useState(45000);
  const [activeTab, setActiveTab] = useState("annual");

  const results = useMemo(() => {
    const savingsPercent = 0.3;
    const estimatedSavings = Math.round(
      hrCost * savingsPercent + employees * 200
    );
    const timeSaved = Math.round(employees * 4.2);
    const complianceReduction = Math.min(85, 40 + employees * 2);

    // Calculate monthly and quarterly projections
    const monthlySavings = Math.round(estimatedSavings / 12);
    const quarterlySavings = Math.round(estimatedSavings / 4);
    const roi = ((estimatedSavings / (hrCost * 0.1)) * 100).toFixed(0);

    return {
      estimatedSavings,
      timeSaved,
      complianceReduction,
      monthlySavings,
      quarterlySavings,
      roi,
    };
  }, [employees, avgSalary, hrCost]);

  const handleEmployeeChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setEmployees(Math.max(0, Math.min(1000, value)));
  };

  const handleSalaryChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setAvgSalary(Math.max(0, Math.min(500000, value)));
  };

  const handleHrCostChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setHrCost(Math.max(0, Math.min(500000, value)));
  };

  return (
    <section
      id="calculator"
      className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full mb-6">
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
                d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm font-semibold text-blue-600">
              Interactive Savings Calculator
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            See How Much You Could Save
          </h2>

          <p className="text-xl text-gray-600">
            Enter your business details and get an instant, personalized savings
            estimate.
          </p>
        </div>

        {/* Calculator Card */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              {/* Input Section */}
              <div className="p-8 lg:p-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Your Details
                </h3>

                <div className="space-y-6">
                  {/* Employees Input */}
                  <div className="space-y-2">
                    <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                      <span>Number of Employees</span>
                      <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded-full text-xs font-semibold">
                        Required
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        type="range"
                        min="1"
                        max="1000"
                        value={employees}
                        onChange={handleEmployeeChange}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="mt-3 flex items-center gap-3">
                        <input
                          type="number"
                          value={employees}
                          onChange={handleEmployeeChange}
                          min="1"
                          max="1000"
                          className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        />
                        <span className="text-sm font-medium text-gray-500">
                          employees
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Average Salary Input */}
                  <div className="space-y-2">
                    <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                      <span>Average Annual Salary</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <span className="text-gray-500">$</span>
                      </div>
                      <input
                        type="number"
                        value={avgSalary}
                        onChange={handleSalaryChange}
                        min="0"
                        max="500000"
                        step="1000"
                        className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      />
                    </div>
                  </div>

                  {/* HR Cost Input */}
                  <div className="space-y-2">
                    <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                      <span>Current HR Admin Cost / Year</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <span className="text-gray-500">$</span>
                      </div>
                      <input
                        type="number"
                        value={hrCost}
                        onChange={handleHrCostChange}
                        min="0"
                        max="500000"
                        step="1000"
                        className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      />
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-500 mb-1">
                        Cost per employee
                      </p>
                      <p className="text-lg font-bold text-gray-900">
                        ${Math.round(hrCost / employees || 0).toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-500 mb-1">Salary ratio</p>
                      <p className="text-lg font-bold text-gray-900">
                        {(
                          (hrCost / (avgSalary * employees)) * 100 || 0
                        ).toFixed(1)}
                        %
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results Section */}
              <div className="p-8 lg:p-10 bg-gradient-to-br from-blue-600 to-indigo-600">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Your Estimated Results
                </h3>
                <p className="text-blue-100 mb-6">
                  Based on industry averages and your inputs
                </p>

                {/* ROI Badge */}
                <div className="inline-block px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm mb-6">
                  <span className="text-white font-semibold">
                    Estimated ROI: {results.roi}%
                  </span>
                </div>

                {/* Tab Selector */}
                <div className="flex gap-2 mb-6">
                  {["annual", "quarterly", "monthly"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeTab === tab
                          ? "bg-white text-blue-600 shadow-lg"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>

                {/* Results Cards */}
                <div className="space-y-4">
                  {/* Annual Savings */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-white"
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
                      <div>
                        <p className="text-sm text-blue-100">Annual Savings</p>
                        <p className="text-3xl font-bold text-white">
                          $
                          {(activeTab === "annual"
                            ? results.estimatedSavings
                            : activeTab === "quarterly"
                            ? results.quarterlySavings
                            : results.monthlySavings
                          ).toLocaleString()}
                        </p>
                        <p className="text-xs text-blue-200 mt-1">
                          {activeTab === "annual"
                            ? "per year"
                            : activeTab === "quarterly"
                            ? "per quarter"
                            : "per month"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Time Saved */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-white"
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
                      <div>
                        <p className="text-sm text-blue-100">
                          Payroll Hours Saved / Year
                        </p>
                        <p className="text-3xl font-bold text-white">
                          {results.timeSaved} hrs
                        </p>
                        <p className="text-xs text-blue-200 mt-1">
                          ≈ {Math.round(results.timeSaved / 8)} work days
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Compliance Reduction */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-white"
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
                      <div>
                        <p className="text-sm text-blue-100">
                          Compliance Risk Reduction
                        </p>
                        <p className="text-3xl font-bold text-white">
                          {results.complianceReduction}%
                        </p>
                        <p className="text-xs text-blue-200 mt-1">
                          Lower audit risk
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <button className="w-full mt-6 px-6 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transform hover:scale-105 transition-all duration-200 shadow-lg">
                  Get Custom Quote
                  <svg
                    className="inline-block ml-2 w-5 h-5"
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
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-8">
            <div className="flex items-center gap-2 text-gray-500">
              <svg
                className="w-5 h-5 text-green-500"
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
              <span className="text-sm font-medium">No obligation</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <svg
                className="w-5 h-5 text-green-500"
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
              <span className="text-sm font-medium">Secure calculation</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <svg
                className="w-5 h-5 text-green-500"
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
              <span className="text-sm font-medium">Instant results</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SavingsCalculator;
