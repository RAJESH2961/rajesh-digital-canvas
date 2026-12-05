import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = "Page not found — G Rajesh";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => {
      document.title = "G Rajesh — Full Stack Developer & AI Engineer";
      robots.remove();
    };
  }, []);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div aria-hidden className="absolute left-1/2 top-1/3 h-80 w-[600px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
      <div className="liquid-glass relative max-w-md p-8 text-center">
        <p className="font-mono text-sm text-primary">404</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">
          There's nothing at <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">{location.pathname}</code>. It may have moved, or the link is incorrect.
        </p>
        <Link to="/" className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-xs font-semibold text-background transition-opacity hover:opacity-90">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
