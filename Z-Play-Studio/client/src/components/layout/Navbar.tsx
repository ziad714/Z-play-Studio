import { Link, useLocation } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe, Gamepad2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { t, toggleLanguage, language, isRTL } = useLanguage();
  const { user, isAuthenticated, logout } = useAuth();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdmin = user?.role === 'admin';

  const navLinks = [
    { href: "/", label: "nav.home" },
    { href: "/games", label: "nav.games" },
    { href: "/about", label: "nav.about" },
    { href: "/contact", label: "nav.contact" },
  ];

  if (isAuthenticated && isAdmin) {
    navLinks.push({ href: "/dashboard", label: "nav.dashboard" });
  }

  const isActive = (path: string) => location === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <Gamepad2 className="w-8 h-8 text-primary animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold font-display tracking-widest text-white group-hover:text-primary transition-colors">
                Z-PLAY
              </span>
              <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                Studio
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "text-sm font-medium tracking-wider uppercase transition-all duration-300 relative py-2",
                  isActive(link.href) 
                    ? "text-primary text-glow" 
                    : "text-muted-foreground hover:text-white hover:text-glow"
                )}
              >
                {t(link.label)}
                {isActive(link.href) && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary box-glow"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleLanguage}
              className="rounded-full hover:bg-primary/10 text-primary"
            >
              <Globe className="w-5 h-5" />
              <span className="sr-only">Toggle Language</span>
              <span className="absolute -bottom-1 text-[10px] font-bold">{language.toUpperCase()}</span>
            </Button>

            {isAuthenticated ? (
              <Button 
                variant="outline" 
                onClick={() => logout()}
                className="border-primary/50 text-primary hover:bg-primary/10 hover:text-white"
              >
                {t('nav.logout')}
              </Button>
            ) : (
              <a href="/api/login">
                <Button 
                  className="bg-primary text-black hover:bg-cyan-400 font-bold tracking-wider"
                >
                  {t('nav.login')}
                </Button>
              </a>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col items-center">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "text-lg font-display tracking-widest uppercase py-2 w-full text-center border-b border-white/5",
                    isActive(link.href) ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {t(link.label)}
                </Link>
              ))}
              
              <div className="flex gap-4 pt-4">
                <Button variant="outline" onClick={toggleLanguage} className="border-white/20">
                  <Globe className="w-4 h-4 mr-2" /> {language.toUpperCase()}
                </Button>
                
                {isAuthenticated ? (
                  <Button onClick={() => logout()} variant="destructive">
                    {t('nav.logout')}
                  </Button>
                ) : (
                   <a href="/api/login">
                    <Button className="bg-primary text-black">
                      {t('nav.login')}
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
