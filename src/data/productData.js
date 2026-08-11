export const productItemsList = [
  {
    id: 1,
    name: "Syltherine",
    subtitle: "Stylish cafe chair",
    price: "Rp 2.500.000",
    oldPrice: "Rp 3.500.000",
    badge: "-30%",
    badgeType: "discount",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Leviosa",
    subtitle: "Stylish cafe chair",
    price: "Rp 1.800.000",
    oldPrice: null,
    badge: null,
    image: "https://images.unsplash.com/photo-1580481072645-022f9a6d8310?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Lolito",
    subtitle: "Luxury big sofa",
    price: "Rp 7.000.000",
    oldPrice: "Rp 14.000.000",
    badge: "-50%",
    badgeType: "discount",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
  },
  {
    id: 4,
    name: "Respira",
    subtitle: "Outdoor bar table and stool",
    price: "Rp 500.000",
    oldPrice: null,
    badge: "New",
    badgeType: "new",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80",
    rating: 4.6,
  },
  {
    id: 5,
    name: "Grifo",
    subtitle: "Night lamp",
    price: "Rp 1.500.000",
    oldPrice: null,
    badge: null,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
  },
  {
    id: 6,
    name: "Muggo",
    subtitle: "Small mug",
    price: "Rp 150.000",
    oldPrice: null,
    badge: "New",
    badgeType: "new",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
    rating: 4.4,
  },
  {
    id: 7,
    name: "Pingky",
    subtitle: "Cute bed set",
    price: "Rp 7.000.000",
    oldPrice: "Rp 14.000.000",
    badge: "-50%",
    badgeType: "discount",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80",
    rating: 5.0,
  },
  {
    id: 8,
    name: "Potty",
    subtitle: "Minimalist flower pot",
    price: "Rp 500.000",
    oldPrice: null,
    badge: "New",
    badgeType: "new",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80",
    rating: 4.3,
  }
];

export const singleProductDetailsData = {
  name: "Asgaard sofa",
  price: "Rs. 250,000.00",
  rating: 5,
  reviewCount: 5,
  description: "Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.",
  sizes: ["L", "XL", "XS"],
  colors: ["#816DFA", "#000000", "#B88E2F"],
  sku: "SS001",
  category: "Sofas",
  tags: ["Sofa", "Chair", "Home", "Shop"],
  images: [
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80"
  ]
};

export const comparisonSpecsData = [
  {
    sectionTitle: "General",
    specs: [
      { label: "Sales Package", prod1: "1 sectional sofa", prod2: "1 Three Seater Sofa" },
      { label: "Model Number", prod1: "TFCBLIGRBL6SRHS", prod2: "DTUBLIGRBL568" },
      { label: "Secondary Material", prod1: "Solid Wood", prod2: "Solid Wood" },
      { label: "Configuration", prod1: "L-shaped", prod2: "L-shaped" },
      { label: "Upholstery Material", prod1: "Fabric + Cotton", prod2: "Fabric + Cotton" },
      { label: "Upholstery Color", prod1: "Bright Grey & Walnut", prod2: "Bright Grey & Walnut" }
    ]
  },
  {
    sectionTitle: "Product",
    specs: [
      { label: "Filling Material", prod1: "Foam", prod2: "Matte Finish" },
      { label: "Finish Type", prod1: "Bright Grey & Walnut", prod2: "Bright Grey & Walnut" },
      { label: "Adjustable Headrest", prod1: "No", prod2: "Yes" },
      { label: "Maximum Load Capacity", prod1: "280 KG", prod2: "300 KG" },
      { label: "Origin of Manufacture", prod1: "India", prod2: "India" }
    ]
  },
  {
    sectionTitle: "Dimensions",
    specs: [
      { label: "Width", prod1: "265.32 cm", prod2: "265.32 cm" },
      { label: "Height", prod1: "76 cm", prod2: "76 cm" },
      { label: "Depth", prod1: "167.76 cm", prod2: "167.76 cm" },
      { label: "Weight", prod1: "45 KG", prod2: "65 KG" },
      { label: "Seat Height", prod1: "41.52 cm", prod2: "41.52 cm" }
    ]
  },
  {
    sectionTitle: "Warranty",
    specs: [
      { label: "Warranty Summary", prod1: "1 Year Manufacturing Warranty", prod2: "1.2 Year Manufacturing Warranty" },
      { label: "Warranty Service Type", prod1: "For Warranty Claims Please Call +91 999 999 9999", prod2: "For Warranty Claims Please Call +91 999 999 9999" },
      { label: "Covered in Warranty", prod1: "Warranty Against Manufacturing Defects Only", prod2: "Warranty Against Manufacturing Defects Only" },
      { label: "Not Covered in Warranty", prod1: "The Warranty Does Not Cover Damages Due To Usage Outside Intended Use", prod2: "The Warranty Does Not Cover Damages Due To Usage Outside Intended Use" },
      { label: "Domestic Warranty", prod1: "1 Year", prod2: "3 Months" }
    ]
  }
];
