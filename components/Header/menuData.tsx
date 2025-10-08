import { Menu } from "@/types/menu";

const menuData: Menu[] = [
  {
    id: 1,
    title: "Home",
    newTab: false,
    path: "/",
  },
  {
    id: 2,
    title: "About",
    newTab: false,
    path: "/about",
  },
  {
    id: 3,
    title: "Services",
    newTab: false,
    path: "/services",
  },
  {
    id: 4,
    title: "Calculators",
    newTab: false,
    submenu: [
      {
        id: 41,
        title: "HRA Exemption",
        newTab: false,
        path: "/calculators/hra-exemption",
      },
      {
        id: 42,
        title: "Gratuity Calculator",
        newTab: false,
        path: "/calculators/gratuity",
      },
      {
        id: 43,
        title: "Income Tax Calculator",
        newTab: false,
        path: "/calculators/income-tax",
      },
    ],
  },
  {
    id: 5,
    title: "Blog",
    newTab: false,
    path: "/blog",
  },
  {
    id: 6,
    title: "Contact",
    newTab: false,
    path: "/support",
  },
  {
    id: 7,
    title: "Useful Links",
    newTab: true, // Open external links in a new tab
    submenu: [
      {
        id: 71,
        title: "MCA",
        newTab: true,
        path: "https://www.mca.gov.in/",
      },
      {
        id: 72,
        title: "Income Tax",
        newTab: true,
        path: "https://incometax.gov.in/",
      },
      {
        id: 73,
        title: "GST Portal",
        newTab: true,
        path: "https://www.gst.gov.in/",
      },
      {
        id: 74,
        title: "TRACES",
        newTab: true,
        path: "https://www.tdscpc.gov.in/app/login.xhtml",
      },
      {
        id: 75,
        title: "NSDL",
        newTab: true,
        path: "https://www.tin-nsdl.com/",
      },
    ],
  },
];

export default menuData;
