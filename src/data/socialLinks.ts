
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

export const contactEmail = "alexcastel.webdev@gmail.com";

export const socialLinks = [
  {
    id: "email",
    label: "Email",
    href: `mailto:${contactEmail}`,
    icon: faEnvelope,
    external: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/alexacastel",
    icon: faLinkedin,
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/lexa-css",
    icon: faGithub,
    external: true,
  },
] as const;
