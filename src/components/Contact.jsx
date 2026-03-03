{
  /* Contact Information & Demo Request */
}
<div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-2xl overflow-hidden">
  <div className="grid lg:grid-cols-2">
    {/* Left side - Contact info */}
    <div className="p-8 lg:p-10 text-white">
      <h3 className="text-2xl font-bold mb-4">Ready to automate your HR?</h3>
      <p className="text-blue-100 mb-6">
        See how our automated PEO solution can simplify your HR and empower your
        business.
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
            <p className="font-semibold">123 Automation Way, SF, CA 94105</p>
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
          <span className="font-semibold text-white">500+</span> companies
          joined this month
        </p>
      </div>
    </div>

    {/* Right side - Demo request form */}
    <div className="p-8 lg:p-10 bg-white">
      <h4 className="text-xl font-bold text-gray-900 mb-4">Request a Demo</h4>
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
</div>;
