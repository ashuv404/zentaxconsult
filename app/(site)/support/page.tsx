import React from "react";
import Contact from "@/components/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Zentax Business Consultants",
  description: "Get in touch with Zentax Business Consultants for expert tax consultation services in Hyderabad. We provide Income Tax filing, GST compliance, and Startup Advisory services across India."
};

const ContactPage = () => {
  return (
    <div className="pb-20 pt-40">
      <Contact />
    </div>
  );
};

export default ContactPage;
