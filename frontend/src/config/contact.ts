export const WHATSAPP_NUMBER = "573124432468";
export const WHATSAPP_DEFAULT_MESSAGE = "Hola Waldo, vi tu página web y me gustaría conversar contigo.";

export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`;

export const INSTAGRAM_USERNAME = "waldo.largo";
export const instagramUrl = `https://instagram.com/${INSTAGRAM_USERNAME}`;

/** URL completa de cada perfil. Mientras esté vacía, el enlace no se muestra en la web. */
export const facebookUrl: string = "";
export const youtubeUrl: string = "";

export type SocialNetwork = "instagram" | "facebook" | "youtube";

const allSocialLinks: { network: SocialNetwork; name: string; label: string; url: string }[] = [
  { network: "instagram", name: "Instagram", label: `@${INSTAGRAM_USERNAME}`, url: instagramUrl },
  { network: "facebook", name: "Facebook", label: "Facebook", url: facebookUrl },
  { network: "youtube", name: "YouTube", label: "YouTube", url: youtubeUrl },
];

export const socialLinks = allSocialLinks.filter(({ url }) => url !== "");
