/* Property data. To add a listing, copy one block, give it a new id and edit the fields.
   images: file names inside the BASE folder. video: optional full URL. lakh: price in lakh (null if not a total price). */
var IMG_BASE = "https://prorealtytalk.com/media/properties/images/";

var PROPERTIES = [
  {
    id: 13, name: "Akasa Elite", type: "Plot",
    price: "₹4,500 / sq.ft", lakh: null,
    short: "Jaitikhera, Lucknow", address: "Jaitikhera, Lucknow",
    beds: null, baths: null, sqft: null,
    images: [
      "Akasa_elite_img_f7CYcSA.webp",
      "assets/images/akasa-elite/akasa-elite-entry-drive.jpg",
      "assets/images/akasa-elite/akasa-elite-aerial-view.jpg",
      "assets/images/akasa-elite/akasa-elite-entry-portal.jpg",
      "assets/images/akasa-elite/akasa-elite-landscaped-walkway.jpg",
      "assets/images/akasa-elite/akasa-elite-pool-concept.jpg"
    ],
    imageAlts: [
      "Akasa Elite project image",
      "Artist's impression of a landscaped entrance drive",
      "Artist's impression of the Akasa Elite township from above",
      "Artist's impression of a residential entrance portal",
      "Artist's impression of a landscaped walkway",
      "Illustrative pool scene shown in the Akasa Elite brochure"
    ],
    galleryNote: "Concept renderings from the project brochure; the completed development may differ.",
    video: null,
    description: "Akasa Elite is a gated residential plotted township in Jaitikhera, Lucknow, developed by Akasa Earth Developers Private Limited. Project information provided for this listing describes a development of over 10 acres with 122 residential plots. The project is under construction; possession is estimated for April 2030.",
    projectFacts: [
      { label: "Developer", value: "Akasa Earth Developers Private Limited" },
      { label: "Development type", value: "Gated residential plotted township" },
      { label: "Project area", value: "Over 10 acres" },
      { label: "Total plots", value: "122 residential plots" },
      { label: "Project status", value: "Under construction" },
      { label: "Launch", value: "April 2025" },
      { label: "Estimated possession", value: "April 2030" }
    ],
    documents: [
      {
        label: "Project brochure",
        title: "Akasa Elite brochure",
        url: "https://prorealtytalk.com/media/properties/brochures/Akasa_Elite_Brochure_14x10_jz9525P.pdf"
      },
      {
        label: "Price list",
        title: "Revised price list · ₹4,500 / sq.ft",
        url: "https://prorealtytalk.com/media/properties/payment_details/Price_List_AKASA_Revised_4500sqft_FdCBpwl.pdf"
      }
    ]
  },
  {
    id: 9, name: "Sahu Pearl", type: "Flat",
    price: "₹63 Lakh", lakh: 63,
    short: "Sultanpur Road (NH-56)", address: "Sultanpur Road (NH-56), near Purvanchal Expressway",
    beds: 2, baths: 2, sqft: 660,
    description: "Sahu City Pearl brings premium 2 and 3 BHK apartments to Sultanpur Road (NH-56), near the Purvanchal Expressway. The project is promoted for its spacious layouts, modern amenities and convenient regional connectivity. This listing is for a 2 BHK apartment; confirm current availability, specifications and charges before booking.",
    images: ["Screenshot_2026-06-07_153213.png", "WhatsApp_Image_2026-06-07_at_15.28.32_1.jpeg", "WhatsApp_Image_2026-06-07_at_15.28.32.jpeg"], video: null,
    documents: [
      {
        label: "Project brochure",
        title: "Sahu City Pearl brochure",
        url: "https://prorealtytalk.com/media/properties/brochures/Pearl_new_Brochure_Final_Without_NumberC2C_11zon.pdf"
      },
      {
        label: "Payment plan",
        title: "Sahu Pearl price list and payment plan",
        url: "https://prorealtytalk.com/media/properties/payment_details/Price_List__Payment_plan_4.pdf"
      }
    ]
  },
  {
    id: 8, name: "Timeless by YTT", type: "Apartment",
    price: "₹1 Cr – 1.15 Cr", lakh: 100,
    short: "Pintal Park City, Sultanpur Road", address: "Pintal Park City, Sultanpur Road, Lucknow",
    beds: 3, baths: 3, sqft: 1649,
    description: "TIMELESS is a residential development in Lucknow offering thoughtfully designed 3 BHK apartments within an integrated township. The project features a 33,325 sq. ft. clubhouse, lifestyle amenities, three-tier security and landscaped green spaces. It is promoted for connectivity to the International Airport, IT City, Palassio Mall, Medanta Hospital and the International Cricket Stadium. Confirm current specifications, availability and charges with the developer.",
    images: ["Screenshot_2026-06-06_161740.png", "Screenshot_2026-06-06_162141.png", "Screenshot_2026-06-06_163103.png"], video: null,
    documents: [
      {
        label: "Project brochure",
        title: "TIMELESS by YTT brochure",
        url: "https://prorealtytalk.com/media/properties/brochures/brochure_with_rera_number_online.pdf"
      },
      {
        label: "Payment details",
        title: "TIMELESS by YTT payment plan",
        url: "https://prorealtytalk.com/media/properties/payment_details/124996.pdf"
      }
    ]
  },
  {
    id: 7, name: "Sapphire Imperial Estate", type: "Apartment",
    price: "₹1.18 Cr", lakh: 118,
    short: "Kasimpur Biruha, Sultanpur Highway",
    address: "Imperial Estates by Sapphire, Kasimpur Biruha & Kabirpur, Lucknow–Sultanpur National Highway, Lucknow – 226501",
    beds: 3, baths: 2, sqft: 1850,
    description: " is presented as a modern residential township with green surroundings and infrastructure. This listing is for a 3-bedroom, 2-bathroom apartment of 1,850 sq. ft. at Imperial Estates by Sapphire, near the Lucknow–Sultanpur National Highway. Verify specific amenities, nearby facilities, availability and current pricing with the developer.",
    images: ["WhatsApp_Image_2026-05-22_at_18.52.43.jpeg", "WhatsApp_Image_2026-05-22_at_18.52.44.jpeg", "WhatsApp_Image_2026-05-22_at_18.52.46.jpeg"],
    video: "https://prorealtytalk.com/media/properties/videos/WhatsApp_Video_2026-05-22_at_18.47.46.mp4",
    documents: [
      {
        label: "Project brochure",
        title: "Sapphire Imperial Estate brochure",
        url: "https://prorealtytalk.com/media/properties/brochures/Imperial_Estates_Brochure_White_Theme_Mobile_Versiom.pdf"
      },
      {
        label: "Price list",
        title: "Imperial Estates price list",
        url: "https://prorealtytalk.com/media/properties/payment_details/Imperial_Estates_Price_List.pdf"
      }
    ]
  },
  {
    id: 6, name: "YTT Project Life and Joy", type: "Flat",
    price: "₹68 Lakh", lakh: 68,
    short: "Pintal Park City, Sultanpur Road", address: "Pintal Park City, Sultanpur Road, Lucknow",
    beds: 2, baths: 2, sqft: 1036,
    description: "YTT Project Life and Joy is a 2-bedroom, 2-bathroom apartment of 1,036 sq. ft. in Pintal Park City on Sultanpur Road, Lucknow. The listing currently shows an asking price of ₹68 lakh. Contact Pro Realty Talk to confirm availability, specifications, amenities and the latest payment schedule.",
    images: ["Screenshot_2026-05-22_182159.png", "Screenshot_2026-05-22_182319.png", "Screenshot_2026-05-22_182345.png", "Screenshot_2026-05-22_182436.png"], video: null,
    documents: [
      {
        label: "Project brochure",
        title: "YTT Project Life and Joy brochure",
        url: "https://prorealtytalk.com/media/properties/brochures/LJ_Final_with_RERA_no.pdf"
      }
    ],
    documentNote: "A payment plan was not available on the published listing. Request the latest verified payment details before booking."
  },
  {
    id: 5, name: "DPS Palladio", type: "Apartment",
    price: "₹1.19 Cr", lakh: 119,
    short: "Pintal Park City, Sultanpur Road", address: "Pintal Park City, Sultanpur Road, Lucknow",
    beds: 3, baths: 3, sqft: 1650,
    description: "DPS Palladio is a residential project in Pintail Park City on Sultanpur Road, Lucknow, offering 2, 3 and 4 BHK apartments. The project is promoted for its modern amenities, green surroundings and connectivity. This listing is for a 3 BHK apartment of 1,650 sq. ft.; confirm current availability, specifications and charges before booking.",
    images: [
      "Screenshot_2026-05-14_145949.png",
      "assets/images/dps-palladio/dps-palladio-exterior-night.jpg",
      "assets/images/dps-palladio/dps-palladio-pool-concept.jpg",
      "assets/images/dps-palladio/dps-palladio-courtyard-concept.jpg"
    ],
    imageAlts: [
      "DPS Palladio listing image",
      "Brochure rendering of DPS Palladio residential towers at night",
      "Brochure rendering of the residential pool and landscaped courtyard",
      "Brochure rendering of residential towers and landscaped grounds"
    ],
    galleryNote: "The brochure images are concept renderings; the completed project may differ.",
    video: null,
    documents: [
      {
        label: "Project brochure",
        title: "DPS Palladio brochure",
        url: "https://prorealtytalk.com/media/properties/brochures/NEW_5DPS__BROCHURE.pdf"
      },
      {
        label: "Payment plan",
        title: "DPS Palladio payment plan",
        url: "https://prorealtytalk.com/media/properties/payment_details/Payment_Plan_03.03.2025_1.pdf"
      }
    ]
  }
];
