import { imagePath } from "../lib/assetPath";

export const Crest = ({ className = "h-12 w-auto" }) => (
  <img src={imagePath("logo.png")} alt="FFRIM" className={className} data-testid="ffrim-crest" />
);

const PATHS = {
  facebook: "M14 9h3V5.5h-3c-2.5 0-4 1.6-4 4V11H7.5v3.5H10V22h3.5v-7.5H16l.5-3.5h-3V9.7c0-.4.2-.7.5-.7z",
  twitter: "M4 4h4.6l4 5.6L17.4 4H20l-6.2 7.2L20.5 20h-4.6l-4.4-6.1L6.3 20H3.7l6.6-7.6z",
  instagram: "M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zm4.5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5-1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  youtube: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z",
  linkedin: "M4 9h3.5v11H4zM5.7 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM9.5 9h3.3v1.5c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.2 2.4 4.2 5.5V20H17v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20H9.5z",
};

export const SocialIcon = ({ name, className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d={PATHS[name]} /></svg>
);
