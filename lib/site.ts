// Everything you will want to change before launch lives here.
export const site = {
  name: "IronXpress",
  city: "Hyderabad",
  tagline: "Crisp clothes. Zero effort.",
  // Replace with your WhatsApp Business number, digits only with country code, e.g. "919876543210".
  whatsappNumber: "",
  // App store links: leave empty until the apps are live and the buttons read "Coming soon".
  appStoreUrl: "",
  playStoreUrl: "",
  email: "",
};

export function whatsappLink(message = "Hi IronXpress, I'd like to book a pickup.") {
  if (!site.whatsappNumber) return "#book";
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
