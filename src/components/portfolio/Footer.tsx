import { getGmailComposeUrl, site, socials } from "@/data/portfolio";

const Footer = () => (
  <footer className="border-t border-black/[0.06] py-10 dark:border-white/[0.08]">
    <div className="container-editorial flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
      <div>
        <p className="font-semibold text-foreground">
          {site.name} · <span className="font-normal text-muted-foreground">{site.role}</span>
        </p>
        <p className="mt-1">© {new Date().getFullYear()} {site.name}. {site.location}.</p>
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <a href={socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          GitHub
        </a>
        <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          LinkedIn
        </a>
        <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          LeetCode
        </a>
        <a href={getGmailComposeUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          Gmail
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
