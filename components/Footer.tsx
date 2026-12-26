import { LINKS } from "@/lib/data/links";

const links = [
  { href: LINKS.github, label: "GitHub" },
  { href: LINKS.linkedin, label: "LinkedIn" },
  { href: LINKS.twitter, label: "X" },
  { href: LINKS.hireMe, label: "About.me" },
];

const Footer = () => (
  <footer className="border-t border-border py-8 text-sm text-muted-foreground">
    <div className="wrap flex flex-wrap items-center justify-between gap-4">
      <p>© {new Date().getFullYear()} Mozammil Raja</p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {links.map(({ href, label }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
