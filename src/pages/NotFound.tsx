import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="pt-20 flex min-h-screen items-center justify-center bg-background">
      <div className="text-center px-4">
        <p className="text-primary text-sm font-semibold uppercase tracking-[0.3em] mb-3">Error</p>
        <h1 className="font-display mb-4 text-6xl font-bold text-foreground">404</h1>
        <p className="mb-8 text-lg text-muted-foreground">Oops! The page you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="inline-block bg-gradient-gold text-primary-foreground px-8 py-3.5 rounded text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
