import React from "react";
import { Twitter, Github, Twitch, Instagram } from "lucide-react";

const Footer = () => {
  const links = [
    {
      href: "https://instagram.com",
      icon: <Instagram />,
    },
    {
      href: "https://twitter.com",
      icon: <Twitter />,
    },
    {
      href: "https://github.com/ughsal",
      icon: <Github />,
    },
    {
      href: "https://twitch.com",
      icon: <Twitch />,
    },
  ];
  return (
    <footer className="w-screen bg-violet-300 py-4 text-black">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
          <p className="text-center md:text-left text-sm">
            &copy; 2026 github.com/ughsal. All rights reserved.
          </p>

          <div className="flex justify-center gap-4">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black transition-colors duration-500 ease-out hover:text-white"
              >
                {link.icon}
              </a>
            ))}
          </div>

          <a
            href="#privacy-policy"
            className="text-center md:text-right text-sm hover:text-white"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
