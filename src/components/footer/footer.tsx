import { useInView } from "framer-motion";
import { useRef } from "react";
import { SiGithub, SiInstagram, SiTelegram } from "react-icons/si";
import { config } from "@/data/config";

const SOCIAL_BUTTONS = [
  {
    name: "Github",
    href: config.social.github,
    icon: <SiGithub size={"20"} color={"#fff"} />,
  },
  {
    name: "Instagram",
    href: config.social.instagram,
    icon: <SiInstagram size={"20"} color={"#fff"} />,
  },
  {
    name: "Telegram",
    href: config.social.telegram,
    icon: <SiTelegram size={"20"} color={"#fff"} />,
  },
];

function Footer() {
  const year = new Date().getFullYear();
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });

  return (
    <footer className="flex w-full shrink-0 flex-col items-center gap-2 border-t border-border px-4 py-6 sm:flex-row md:px-6 sm:justify-between pointer-events-auto">
      <p className="text-xs text-gray-500 dark:text-gray-400">
        © {year} {config.author}. All rights reserved.
      </p>
      <div ref={ref} className="z-10 flex gap-2">
        {show &&
          SOCIAL_BUTTONS.map((button) => (
            <a
              href={button.href}
              key={button.name}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-10 w-10"
            >
              {button.icon}
            </a>
          ))}
      </div>
    </footer>
  );
}

export default Footer;
