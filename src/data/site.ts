/**
 * The shop's details, in one place. Sources: Google Maps listing and Instagram, checked 26 Dec 2026.
 * DOMAIN: leave empty until the web address is bought. While empty, every page tells search engines
 * not to list it. Put the address here (for example "https://yourdomain.com") to go live for Google.
 */
export const DOMAIN = "";

export const SITE = {
  name: "Arthouse",
  tagline: "Your Home. Your Earth.",
  phone: "+91 96331 89600",
  tel: "+919633189600",
  wa: "919633189600",
  street: "Opposite Government Health Centre, Pallikandy",
  city: "Kozhikode",
  alt: "Calicut",
  region: "Kerala",
  pin: "673003",
  lat: 11.2334863,
  lng: 75.7788034,
  map: "https://www.google.com/maps?cid=9151467545810998279",
  instagram: "https://www.instagram.com/arthouse_for_you/",
  hours: "Monday to Saturday, 10 am to 6 pm",
  closed: "Closed on Sunday",
};

export const wa = (text: string) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
