import React from "react";
import Services from "@/components/Services";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services - Zentax Business Consultants",
  description: "Comprehensive tax and business services including Income Tax filing, GST compliance, Startup Advisory, Business Setup, ROC Compliance, and Accounting services in Hyderabad, India."
};

const ServicesPage = () => {
  return (
    <div className="pb-20 pt-40">
      <Services />
    </div>
  );
};

export default ServicesPage;