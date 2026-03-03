import React, { useState, useMemo, useEffect, useRef } from "react";

const PayrollSimulator = () => {
  const [salary, setSalary] = useState(65000);
  const [state, setState] = useState("California");
  const [selectedBenefits, setSelectedBenefits] = useState([
    "Health Insurance",
  ]);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "👋 Hi there! I'm your AI payroll assistant. I can help you understand these calculations. Here are some questions you can ask me:",
      sender: "bot",
      suggestions: [
        "How are taxes calculated?",
        "What benefits should I choose?",
        "Explain net pay",
        "Compare to last year",
      ],
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [animatingValue, setAnimatingValue] = useState(false);
  const [botTyping, setBotTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef(null);

  const states = [
    "California",
    "Texas",
    "New York",
    "Florida",
    "Illinois",
    "Washington",
    "Massachusetts",
    "Colorado",
    "Georgia",
    "Pennsylvania",
  ];

  const benefitsOptions = [
    {
      id: "health",
      name: "Health Insurance",
      cost: 6500,
      icon: <HealthIcon />,
      description:
        "Comprehensive medical coverage including doctor visits, hospital stays, and prescriptions",
    },
    {
      id: "401k",
      name: "401(k) Match",
      cost: 2200,
      icon: <RetirementIcon />,
      description: "Company matches employee contributions up to 4% of salary",
    },
    {
      id: "dental",
      name: "Dental & Vision",
      cost: 1200,
      icon: <DentalIcon />,
      description:
        "Coverage for dental cleanings, eye exams, and glasses/contacts",
    },
    {
      id: "life",
      name: "Life Insurance",
      cost: 600,
      icon: <LifeIcon />,
      description: "Basic life insurance coverage at 2x annual salary",
    },
  ];

  const taxRates = {
    California: 0.086,
    Texas: 0.068,
    "New York": 0.082,
    Florida: 0.065,
    Illinois: 0.075,
    Washington: 0.072,
    Massachusetts: 0.078,
    Colorado: 0.07,
    Georgia: 0.066,
    Pennsylvania: 0.074,
  };

  // FAQ database for quick answers
  const faqDatabase = {
    "how are taxes calculated": {
      answer: (state, results) =>
        `Taxes in ${state} are calculated based on federal (22%), FICA (7.65%), and state (${results.taxRate.toFixed(
          1
        )}%) rates. For a $${salary.toLocaleString()} salary, that's approximately $${(
          results.federalTax +
          results.ficaTax +
          results.stateTax
        ).toLocaleString()} total.`,
      category: "tax",
    },
    "what benefits should i choose": {
      answer: () =>
        `Based on your salary, I recommend starting with Health Insurance as it provides the most value. The 401(k) match is essentially free money from your employer. Dental & Vision and Life Insurance are relatively low-cost additions that provide good coverage.`,
      category: "benefits",
    },
    "explain net pay": {
      answer: (state, results) =>
        `Net pay is what an employee takes home after all deductions. For this employee, gross salary is $${salary.toLocaleString()}, after deductions of $${(
          results.federalTax +
          results.ficaTax +
          results.stateTax
        ).toLocaleString()}, the net pay is $${results.netPay.toLocaleString()}.`,
      category: "general",
    },
    "compare to last year": {
      answer: () =>
        `Compared to last year, our platform has improved accuracy by 15% and reduced processing time by 40%. We've also added new compliance features and expanded to 10 states.`,
      category: "comparison",
    },
    "what is the total cost": {
      answer: (state, results) =>
        `The total employer cost for this employee in ${state} is $${results.totalCost.toLocaleString()}, which includes salary ($${salary.toLocaleString()}), employer taxes ($${results.employerTax.toLocaleString()}), and benefits ($${results.benefitTotal.toLocaleString()}).`,
      category: "cost",
    },
    "how much is take home": {
      answer: (state, results) =>
        `The employee's monthly take-home pay is approximately $${Math.round(
          results.netPay / 12
        ).toLocaleString()}, or $${Math.round(
          results.netPay / 26
        ).toLocaleString()} bi-weekly.`,
      category: "pay",
    },
  };

  // Auto-scroll chat to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Animate value changes
  useEffect(() => {
    setAnimatingValue(true);
    const timer = setTimeout(() => setAnimatingValue(false), 300);
    return () => clearTimeout(timer);
  }, [salary, state, selectedBenefits]);

  const results = useMemo(() => {
    const taxRate = taxRates[state] || 0.07;
    const employerTax = Math.round(salary * taxRate);
    const benefitTotal = selectedBenefits.reduce((sum, benefit) => {
      const benefitObj = benefitsOptions.find((b) => b.name === benefit);
      return sum + (benefitObj?.cost || 0);
    }, 0);
    const federalTax = Math.round(salary * 0.22);
    const ficaTax = Math.round(salary * 0.0765);
    const stateTax = Math.round(salary * taxRate * 0.6);
    const netPay = Math.round(salary - federalTax - ficaTax - stateTax);
    const totalCost = salary + employerTax + benefitTotal;
    const hourlyRate = Math.round(salary / 2080);
    const monthlyNet = Math.round(netPay / 12);
    const biweeklyNet = Math.round(netPay / 26);

    return {
      employerTax,
      benefitTotal,
      netPay,
      totalCost,
      federalTax,
      ficaTax,
      stateTax,
      hourlyRate,
      monthlyNet,
      biweeklyNet,
      taxRate: taxRate * 100,
    };
  }, [salary, state, selectedBenefits]);

  const toggleBenefit = (benefitName) => {
    setSelectedBenefits((prev) =>
      prev.includes(benefitName)
        ? prev.filter((b) => b !== benefitName)
        : [...prev, benefitName]
    );
  };

  const findBestAnswer = (question) => {
    const lowerQuestion = question.toLowerCase();

    // Try to find exact match in FAQ
    for (const [key, value] of Object.entries(faqDatabase)) {
      if (lowerQuestion.includes(key)) {
        return value.answer(state, results);
      }
    }

    // Check for keywords
    if (
      lowerQuestion.includes("tax") ||
      lowerQuestion.includes("withholding")
    ) {
      return faqDatabase["how are taxes calculated"].answer(state, results);
    }
    if (
      lowerQuestion.includes("benefit") ||
      lowerQuestion.includes("insurance")
    ) {
      return faqDatabase["what benefits should i choose"].answer(
        state,
        results
      );
    }
    if (lowerQuestion.includes("net") || lowerQuestion.includes("take home")) {
      return faqDatabase["how much is take home"].answer(state, results);
    }
    if (lowerQuestion.includes("cost") || lowerQuestion.includes("total")) {
      return faqDatabase["what is the total cost"].answer(state, results);
    }
    if (
      lowerQuestion.includes("compare") ||
      lowerQuestion.includes("last year")
    ) {
      return faqDatabase["compare to last year"].answer(state, results);
    }

    // Default response
    return `I'm not sure about that specific question. Here are some things I can help with:
    • Tax calculations in ${state}
    • Benefits recommendations
    • Net pay breakdown
    • Total employer cost
    • Comparison to industry standards`;
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, text: inputMessage, sender: "user" },
    ]);

    setInputMessage("");
    setBotTyping(true);
    setShowSuggestions(false);

    // Simulate bot thinking
    setTimeout(() => {
      const answer = findBestAnswer(inputMessage);

      // Add bot response with suggestions if appropriate
      const newMessage = {
        id: messages.length + 2,
        text: answer,
        sender: "bot",
      };

      // Add follow-up suggestions for certain topics
      if (inputMessage.toLowerCase().includes("tax")) {
        newMessage.suggestions = [
          "What about federal taxes?",
          "How to reduce taxes?",
          "Compare to other states",
        ];
      } else if (inputMessage.toLowerCase().includes("benefit")) {
        newMessage.suggestions = [
          "Cost breakdown",
          "Which is best value?",
          "Can I change later?",
        ];
      } else {
        newMessage.suggestions = [
          "How are taxes calculated?",
          "What benefits should I choose?",
          "Explain net pay",
        ];
      }

      setMessages((prev) => [...prev, newMessage]);
      setBotTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion);
    setTimeout(() => handleSendMessage(), 100);
  };

  return (
    <section
      id="payroll"
      className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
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
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-sm font-semibold text-blue-600">
              Payroll Simulator
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Preview Your{" "}
            <span className="relative">
              <span className="relative z-10 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Payroll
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
              </svg>
            </span>
          </h2>

          <p className="text-xl text-gray-600">
            See real-time calculations with our AI-powered payroll assistant
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Input Form */}
          <div className="space-y-6">
            {/* Salary Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full mr-3"></span>
                Employee Details
              </h3>

              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                    <span>Annual Salary</span>
                    <span className="text-xs text-gray-500">
                      (${salary.toLocaleString()})
                    </span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="text-gray-500 font-medium">$</span>
                    </div>
                    <input
                      type="range"
                      min="30000"
                      max="200000"
                      step="1000"
                      value={salary}
                      onChange={(e) => setSalary(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="mt-3">
                      <input
                        type="number"
                        value={salary}
                        onChange={(e) =>
                          setSalary(parseInt(e.target.value) || 0)
                        }
                        min="0"
                        className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                    <span>State</span>
                    <span className="text-xs text-gray-500">
                      Tax rate: {results.taxRate.toFixed(1)}%
                    </span>
                  </label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition appearance-none bg-white"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20' stroke='%236B7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                      backgroundPosition: "right 1rem center",
                      backgroundRepeat: "no-repeat",
                      backgroundSize: "1.5em 1.5em",
                      paddingRight: "2.5rem",
                    }}
                  >
                    {states.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                    <span>Benefits</span>
                    <span className="text-xs text-gray-500">
                      {selectedBenefits.length} selected
                    </span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {benefitsOptions.map((benefit) => (
                      <button
                        key={benefit.id}
                        onClick={() => toggleBenefit(benefit.name)}
                        onMouseEnter={() => setActiveTooltip(benefit.id)}
                        onMouseLeave={() => setActiveTooltip(null)}
                        className={`relative p-4 rounded-xl border-2 transition-all duration-200 ${
                          selectedBenefits.includes(benefit.name)
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-200 bg-gray-50"
                        }`}
                      >
                        <div className="flex flex-col items-center text-center">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 ${
                              selectedBenefits.includes(benefit.name)
                                ? "text-blue-600"
                                : "text-gray-500"
                            }`}
                          >
                            {benefit.icon}
                          </div>
                          <span
                            className={`text-xs font-medium ${
                              selectedBenefits.includes(benefit.name)
                                ? "text-blue-600"
                                : "text-gray-600"
                            }`}
                          >
                            {benefit.name}
                          </span>
                          <span className="text-xs text-gray-400 mt-1">
                            +${benefit.cost.toLocaleString()}/yr
                          </span>
                        </div>

                        {/* Tooltip with description */}
                        {activeTooltip === benefit.id && (
                          <div className="absolute -top-24 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-2 px-3 rounded-lg whitespace-normal w-48 text-center z-20">
                            {benefit.description}
                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Hourly Rate</p>
                <p className="text-lg font-bold text-gray-900">
                  ${results.hourlyRate}/hr
                </p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Monthly Net</p>
                <p className="text-lg font-bold text-gray-900">
                  ${results.monthlyNet.toLocaleString()}
                </p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Tax Burden</p>
                <p className="text-lg font-bold text-gray-900">
                  {(
                    ((results.federalTax + results.ficaTax + results.stateTax) /
                      salary) *
                    100
                  ).toFixed(1)}
                  %
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="space-y-6">
            {/* Payroll Breakdown */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <span className="w-1 h-6 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full mr-3"></span>
                  Payroll Breakdown
                </h3>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    animatingValue
                      ? "bg-blue-100 text-blue-600 animate-pulse"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  Live
                </span>
              </div>

              <div className="space-y-4">
                <PayrollRow
                  label="Gross Salary"
                  value={`$${salary.toLocaleString()}`}
                  tooltip="Base annual salary before deductions"
                />

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-xs font-medium text-gray-400 mb-3">
                    Deductions
                  </p>
                  <div className="space-y-3 pl-4">
                    <PayrollRow
                      label="Federal Tax (22%)"
                      value={`$${results.federalTax.toLocaleString()}`}
                      muted
                      tooltip="Federal income tax withholding"
                    />
                    <PayrollRow
                      label="FICA (7.65%)"
                      value={`$${results.ficaTax.toLocaleString()}`}
                      muted
                      tooltip="Social Security & Medicare"
                    />
                    <PayrollRow
                      label="State Tax"
                      value={`$${results.stateTax.toLocaleString()}`}
                      muted
                      tooltip={`${results.taxRate.toFixed(1)}% state tax`}
                    />
                  </div>
                </div>

                <PayrollRow
                  label="Employee Net Pay"
                  value={`$${results.netPay.toLocaleString()}`}
                  highlight
                  tooltip="Take-home pay after all deductions"
                />

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-xs font-medium text-gray-400 mb-3">
                    Employer Costs
                  </p>
                  <div className="space-y-3 pl-4">
                    <PayrollRow
                      label="Employer Taxes"
                      value={`$${results.employerTax.toLocaleString()}`}
                      muted
                      tooltip="State unemployment & other employer taxes"
                    />
                    <PayrollRow
                      label="Benefits Cost"
                      value={`$${results.benefitTotal.toLocaleString()}`}
                      muted
                      tooltip="Selected employee benefits"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-4 mt-4">
                  <PayrollRow
                    label="Total Employer Cost"
                    value={`$${results.totalCost.toLocaleString()}`}
                    white
                  />
                </div>
              </div>

              <button className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center group">
                <span>Run Full Payroll</span>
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
        </div>

        {/* AI Bot Assistant - Enhanced */}
        <div className="fixed bottom-6 right-6 z-50">
          {/* Chat Window */}
          {chatOpen && (
            <div className="absolute bottom-20 right-0 w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden mb-4 animate-slideUp">
              {/* Chat Header with Avatar */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                        <svg
                          className="w-7 h-7 text-white"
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
                      <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold flex items-center gap-2">
                        Payroll Assistant
                        <span className="px-1.5 py-0.5 bg-white/20 rounded-full text-[10px] text-white">
                          BETA
                        </span>
                      </h4>
                      <p className="text-xs text-blue-100">
                        AI-powered • Always online
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setChatOpen(false)}
                    className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <svg
                      className="w-5 h-5 text-white"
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
                  </button>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="h-96 overflow-y-auto p-4 bg-gray-50">
                {messages.map((msg) => (
                  <div key={msg.id}>
                    <div
                      className={`mb-3 ${
                        msg.sender === "user" ? "text-right" : "text-left"
                      }`}
                    >
                      <div
                        className={`inline-block max-w-[85%] p-3 rounded-2xl ${
                          msg.sender === "user"
                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-none"
                            : "bg-white text-gray-800 rounded-bl-none shadow-md"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        {msg.sender === "user" ? "You" : "AI Assistant"}
                      </p>
                    </div>

                    {/* Suggestions */}
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {msg.suggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs text-gray-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 transition-all"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Typing indicator */}
                {botTyping && (
                  <div className="flex items-center gap-2 text-gray-500">
                    <div className="bg-white rounded-2xl p-3 shadow-md">
                      <div className="flex gap-1">
                        <span
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        ></span>
                        <span
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        ></span>
                        <span
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        ></span>
                      </div>
                    </div>
                    <span className="text-xs">AI is thinking...</span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick questions */}
              {showSuggestions && (
                <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
                  <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "How are taxes calculated?",
                      "What benefits should I choose?",
                      "Explain net pay",
                    ].map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSuggestionClick(q)}
                        className="px-2 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:border-blue-300 hover:text-blue-600 transition-all"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat Input with Quick Actions */}
              <div className="p-4 bg-white border-t border-gray-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Ask about payroll, taxes, benefits..."
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all ${
                      inputMessage.trim()
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg"
                        : "bg-gray-300 cursor-not-allowed"
                    }`}
                  >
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
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      />
                    </svg>
                  </button>
                </div>

                {/* Context-aware hints */}
                <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>
                    Try: "How much is take home?" or "Compare to last year"
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Bot Button with Status */}
          <button
            onClick={() => setChatOpen(!chatOpen)}
            className="relative group"
          >
            {/* Ripple effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse"></div>

            {/* Main button */}
            <div className="relative w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-xl transform hover:scale-110 hover:rotate-3 transition-all duration-300">
              <svg
                className="w-8 h-8 text-white"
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

              {/* Online indicator */}
              <span className="absolute -top-1 -right-1">
                <span className="relative flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-white"></span>
                </span>
              </span>
            </div>

            {/* Tooltip */}
            {!chatOpen && (
              <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-sm py-2 px-3 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                👋 Ask me anything!
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
              </span>
            )}

            {/* Notification badge (unread count) */}
            {!chatOpen && messages.length > 1 && (
              <span className="absolute -top-2 -left-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                {messages.filter((m) => m.sender === "bot" && m.id > 1).length}
              </span>
            )}
          </button>
        </div>

        {/* Gradient definition */}
        <svg className="absolute" width="0" height="0">
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </svg>
      </div>

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </section>
  );
};

// Payroll Row Component
const PayrollRow = ({ label, value, muted, highlight, white, tooltip }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className="flex justify-between items-center relative"
      onMouseEnter={() => tooltip && setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <span
        className={`text-sm flex items-center gap-1 ${
          white ? "text-white" : muted ? "text-gray-500" : "text-gray-700"
        }`}
      >
        {label}
        {tooltip && (
          <svg
            className="w-4 h-4 text-gray-400 cursor-help"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        )}
      </span>
      <span
        className={`text-sm font-semibold ${
          white
            ? "text-white"
            : highlight
            ? "text-blue-600 text-lg"
            : "text-gray-900"
        }`}
      >
        {value}
      </span>

      {/* Tooltip */}
      {showTooltip && tooltip && (
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-2 px-3 rounded-lg whitespace-nowrap z-20">
          {tooltip}
          <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
        </div>
      )}
    </div>
  );
};

// Icon Components (same as before)
const HealthIcon = () => (
  <svg
    className="w-6 h-6"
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

const RetirementIcon = () => (
  <svg
    className="w-6 h-6"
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

const DentalIcon = () => (
  <svg
    className="w-6 h-6"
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
);

const LifeIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);

export default PayrollSimulator;
