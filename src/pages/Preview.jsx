import React from "react";
import { Navbar } from "../components/Navbar";
import HeroSection from "../components/Hero";
import SavingsCalculator from "../components/Calculator";
import HowItWorks from "../components/HowItWorks";
import Dashboard from "../components/Dashboard";
import ComparisonTable from "../components/Comparison";
import PayrollSimulator from "../components/Payroll";
import Footer from "../components/Footer";

const Preview = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <SavingsCalculator />
      <HowItWorks />
      <PayrollSimulator />
      <ComparisonTable />

      <Dashboard />
      <Footer />
    </div>
  );
};

export default Preview;
