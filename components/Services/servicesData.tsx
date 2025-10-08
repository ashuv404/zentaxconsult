import { Service } from "@/types/service";

const servicesData: Service[] = [
  {
    id: 1,
    icon: "/images/new/tax calculation.glb",
    title: "Income Tax Services",
    description: "Comprehensive solutions for all your income tax needs, from ITR filing and TDS returns to strategic tax planning and notice management.",
    slug: "income-tax-services",
    features: [
      "ITR Filing",
      "Income Tax Notice Management", 
      "Income Tax Appeal Advisory",
      "TDS Returns",
      "Tax Advisory Services",
      "Search and Seizure Services",
      "Transfer Pricing",
      "Capital Gain Advisory",
      "Expat Taxation for NRIs"
    ],
    detailedDescription: "We serve clients across India from our base in Hyderabad with expert income tax services that ensure compliance and optimize your tax liability."
  },
  {
    id: 2,
    icon: "/images/new/Calculator.glb", 
    title: "GST Services",
    description: "Expert handling of all GST matters in India, including registration, return filing, appeals, and compliance reviews.",
    slug: "gst-services",
    features: [
      "GST Registration",
      "GST Return Filing",
      "GST Appeals",
      "GST Compliance Reviews",
      "GST Audit Support",
      "Input Tax Credit Optimization",
      "GST Refund Processing",
      "GST Advisory Services"
    ],
    detailedDescription: "Ensuring your business stays compliant and efficient with comprehensive GST solutions tailored for Indian businesses."
  },
  {
    id: 3,
    icon: "/images/new/application.glb",
    title: "Startup Advisory", 
    description: "Your one-stop solution for launching and growing your startup, from company formation and DPIIT recognition to fundraising advisory.",
    slug: "startup-advisory",
    features: [
      "Company Registration",
      "DPIIT Recognition",
      "Fundraising Advisory",
      "Virtual CFO Services",
      "Startup Compliance",
      "Business Plan Development",
      "Investor Relations",
      "Legal Documentation"
    ],
    detailedDescription: "Complete startup support to help you launch and grow with clarity in the dynamic Indian startup ecosystem."
  },
  {
    id: 4,
    icon: "/images/new/bank.glb",
    title: "Business Setup",
    description: "Seamlessly establish and operate your business in the dynamic Indian market with expert guidance on incorporation and compliance.",
    slug: "business-setup", 
    features: [
      "Company Incorporation",
      "Partnership Registration",
      "LLP Formation",
      "Sole Proprietorship Setup",
      "Business License Acquisition",
      "Regulatory Compliance",
      "Operational Setup",
      "Market Entry Strategy"
    ],
    detailedDescription: "Expert support for establishing and running your business in India with comprehensive incorporation and operational guidance."
  },
  {
    id: 5,
    icon: "/images/new/folder.glb",
    title: "ROC Compliance",
    description: "Ensuring your company stays fully compliant with all Registrar of Companies regulations, including annual filings and secretarial services.",
    slug: "roc-compliance",
    features: [
      "Annual Filing (AOC-4, MGT-7)",
      "Board Resolutions",
      "Secretarial Services", 
      "Compliance Calendar",
      "Director Appointments",
      "Share Transfer Documentation",
      "Statutory Registers Maintenance",
      "ROC Liaison"
    ],
    detailedDescription: "Managed by our Hyderabad experts to ensure your company meets all regulatory requirements seamlessly."
  },
  {
    id: 6,
    icon: "/images/new/accounting.glb", 
    title: "Accounting & Bookkeeping",
    description: "Professional accounting, bookkeeping, and payroll services to keep your business finances accurate, organized, and compliant.",
    slug: "accounting-bookkeeping",
    features: [
      "Monthly Bookkeeping",
      "Financial Statement Preparation",
      "Payroll Processing",
      "Expense Management",
      "Cash Flow Management",
      "Financial Reporting",
      "Tax-ready Books",
      "Cloud Accounting Setup"
    ],
    detailedDescription: "Comprehensive financial management services for India-wide operations, ensuring accuracy and compliance."
  },
];

export default servicesData;