export const SITE_CONFIG = {
  name: "ABD Naturals",
  tagline: "Rooted in Nature. Made With Purpose.",
  whatsappNumber: "2347018846670",
  whatsappBaseUrl: "https://wa.me/2347018846670",
  instagramUrl: "https://www.instagram.com/abdnaturals?cnvx=NmUzdDl4Zzg0bmZy",
  instagramHandle: "@abdnaturals",
  email: "abdnaturalss@gmail.com",
};

export function getWhatsAppLink(message?: string): string {
  if (!message) return SITE_CONFIG.whatsappBaseUrl;
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

