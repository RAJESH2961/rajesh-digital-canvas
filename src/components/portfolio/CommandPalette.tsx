import { useEffect, useState } from "react";
import { Copy, Download, FolderGit2, Github, Hash, Linkedin, Mail, Moon, Sun } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { getGmailComposeUrl, navItems, projects, site, socials } from "@/data/portfolio";
import { useTheme } from "@/contexts/ThemeContext";
import { useToast } from "@/hooks/use-toast";

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { toast } = useToast();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const external = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search sections, projects, or actions..." />
      <CommandList>
        <CommandEmpty>No matching results found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          {navItems.map((n) => (
            <CommandItem key={n.id} onSelect={() => run(() => go(n.id))}>
              <Hash className="h-4 w-4 text-primary" />
              <span>{n.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Projects">
          {projects.map((p) => (
            <CommandItem
              key={p.slug}
              value={`project ${p.title} ${p.tech.join(" ")}`}
              onSelect={() => run(() => go("projects"))}
            >
              <FolderGit2 className="h-4 w-4 text-primary" />
              <span>{p.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => run(toggleTheme)}>
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            Switch to {isDark ? "Light" : "Dark"} Theme
          </CommandItem>
          <CommandItem
            onSelect={() =>
              run(() => {
                const a = document.createElement("a");
                a.href = site.resumeUrl;
                a.download = site.resumeFileName;
                a.click();
              })
            }
          >
            <Download className="h-4 w-4" /> Download Résumé (PDF)
          </CommandItem>
          <CommandItem
            onSelect={() =>
              run(() => {
                navigator.clipboard?.writeText(socials.email);
                toast({ title: "Email copied", description: socials.email });
              })
            }
          >
            <Copy className="h-4 w-4" /> Copy Email ({socials.email})
          </CommandItem>
          <CommandItem onSelect={() => run(() => external(getGmailComposeUrl()))}>
            <Mail className="h-4 w-4" /> Send Email via Gmail
          </CommandItem>
          <CommandItem onSelect={() => run(() => external(socials.github))}>
            <Github className="h-4 w-4" /> Open GitHub
          </CommandItem>
          <CommandItem onSelect={() => run(() => external(socials.linkedin))}>
            <Linkedin className="h-4 w-4" /> Open LinkedIn
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default CommandPalette;
