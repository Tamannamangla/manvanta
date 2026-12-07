/**
 * The site-wide structured data (Organization, LocalBusiness, WebSite) that every page carries,
 * previously inline in index.html. Business details edited in the admin's Settings (SITE.settings)
 * update it the same way the old template replacement did.
 */
import { CONTACT } from "./products";
import { SITE } from "./cms";

const email = SITE.settings.contact?.email || CONTACT.email;
const phone = SITE.settings.contact?.phone
  ? SITE.settings.contact.phone.trim().replace(/\s+/g, "-")
  : CONTACT.phone.replace(/\s+/g, "-");

const LOGO = "https://manvantaessentials.com/images/manvanta-logo.png";
const IMAGE = "https://manvantaessentials.com/og-image.jpg";

const address = {
  "@type": "PostalAddress",
  streetAddress: "Kh. No. 152/1, Ground Floor, Budhpur, Bijapur",
  addressLocality: "Delhi",
  addressRegion: "Delhi",
  postalCode: "110036",
  addressCountry: "IN",
};

export const SITE_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://manvantaessentials.com/#organization",
      name: "Manvanta Essentials",
      alternateName: ["Manvanta", "Manvanta Essential", "manvantaessential", "manvantaessentials", "ManvantaEssentials", "manvantaessentials.com", "Manvanta Essentials India", "Manvanta Essentials Delhi", "Manvantha Essentials", "Manwanta Essentials", "Manavanta Essentials", "Manvanta Esentials"],
      url: "https://manvantaessentials.com/",
      logo: { "@type": "ImageObject", url: LOGO, width: 1280, height: 420 },
      image: IMAGE,
      description: "Delhi-based B2B supplier of food ingredients, food chemicals and specialty materials to manufacturers across India.",
      slogan: "Trusted ingredients. Reliable partners.",
      email,
      telephone: phone,
      founder: { "@type": "Person", name: "Manthan Mangla" },
      address,
      areaServed: { "@type": "Country", name: "India" },
      sameAs: [
        "https://www.linkedin.com/company/manvantaessentials/",
        "https://www.google.com/maps/place/Manvanta+Essentials/data=!4m2!3m1!1s0x390d013cffb51209:0x44971b0e00dfc462",
        "https://www.indiamart.com/manvanta-essentials/",
      ],
      knowsAbout: [
        "Food ingredients",
        "Dairy ingredients",
        "Plant proteins",
        "Cocoa powder",
        "Hydrocolloids and gums",
        "Starch",
        "Sweeteners and polyols",
        "Emulsifiers",
        "Bakery ingredients",
        "Food acids and preservatives",
        "Food additives",
        "Food-grade chemicals",
        "Chemical trading and distribution",
        "Chemical supplier approval and certificates of analysis",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: phone,
        email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": ["WholesaleStore", "LocalBusiness"],
      "@id": "https://manvantaessentials.com/#business",
      name: "Manvanta Essentials",
      description: "B2B supplier of food ingredients, food chemicals and specialty materials to businesses across India. Quotations, technical documents and regular supply.",
      url: "https://manvantaessentials.com/",
      logo: LOGO,
      image: IMAGE,
      telephone: phone,
      email,
      founder: { "@type": "Person", name: "Manthan Mangla" },
      address,
      areaServed: { "@type": "Country", name: "India" },
      currenciesAccepted: "INR",
      hasMap: "https://www.google.com/maps/place/Manvanta+Essentials/data=!4m2!3m1!1s0x390d013cffb51209:0x44971b0e00dfc462",
      parentOrganization: { "@id": "https://manvantaessentials.com/#organization" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Manvanta Essentials product catalogue",
        url: "https://manvantaessentials.com/products",
        itemListElement: [
          { "@type": "OfferCatalog", name: "Food Ingredients", url: "https://manvantaessentials.com/food-ingredients" },
          { "@type": "OfferCatalog", name: "Industrial & Food Chemicals", url: "https://manvantaessentials.com/industrial-chemicals" },
          { "@type": "OfferCatalog", name: "Specialty Materials", url: "https://manvantaessentials.com/specialty-materials" },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://manvantaessentials.com/#website",
      name: "Manvanta Essentials",
      alternateName: ["Manvanta", "Manvanta Essential", "manvantaessential", "manvantaessentials", "ManvantaEssentials", "manvantaessentials.com"],
      url: "https://manvantaessentials.com/",
      inLanguage: "en-IN",
      publisher: { "@id": "https://manvantaessentials.com/#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: "https://manvantaessentials.com/products?q={search_term_string}" },
        "query-input": "required name=search_term_string",
      },
    },
  ],
});
