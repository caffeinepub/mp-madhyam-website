import { Link } from '@tanstack/react-router';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetSiteSettings, useIsCallerAdmin } from '../hooks/useQueries';
import { Badge } from '@/components/ui/badge';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const { data: siteSettings } = useGetSiteSettings();
  const { data: isAdmin, isLoading: isAdminLoading, isFetching: isAdminFetching } = useIsCallerAdmin();
  
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';
  
  // Debug logging to help troubleshoot
  console.log('Header render:', { 
    isAuthenticated, 
    isAdmin, 
    isAdminLoading, 
    isAdminFetching,
    principal: identity?.getPrincipal().toString(),
    currentUrl: window.location.href
  });

  // Additional troubleshooting help when user is logged in but not admin
  if (isAuthenticated && !isAdmin && !isAdminLoading && !isAdminFetching) {
    console.warn('⚠️ Admin access not granted. To become admin:', {
      step1: 'Check your deployment URL for caffeineAdminToken parameter',
      step2: `Add #caffeineAdminToken=YOUR_TOKEN to current URL: ${window.location.origin}${window.location.pathname}#caffeineAdminToken=YOUR_TOKEN`,
      step3: 'Refresh the page and log in again',
      currentUrl: window.location.href,
      hasHashToken: window.location.hash.includes('caffeineAdminToken')
    });
  }

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
      }
    }
  };

  const menuItems = [
    { label: 'होम', path: '/' },
    { label: 'हमारे बारे में', path: '/about' },
    { label: 'हमारी सेवाएं', path: '/services' },
    { label: 'संपर्क करें', path: '/contact' },
    { label: 'ग्रेडेशन सूची', path: '/gradation' },
    { label: 'टेंडर', path: '/tender' },
    { label: 'कर्मचारी संपत्ति', path: '/employee-assets' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-card shadow-md">
      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo and Site Name */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            {siteSettings?.logoUrl && (
              <img 
                src={siteSettings.logoUrl} 
                alt="Logo" 
                className="h-12 w-12 object-contain"
              />
            )}
            <div className="flex flex-col">
              <h1 className="notranslate text-2xl font-bold text-primary md:text-3xl">
                मध्यप्रदेश माध्यम
              </h1>
              <p className="notranslate text-xs md:text-sm text-muted-foreground">
                मध्यप्रदेश सरकार का उपक्रम
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="px-4 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
                activeProps={{ className: 'text-primary bg-muted' }}
              >
                {item.label}
              </Link>
            ))}
            
            {/* External Employment Link */}
            {siteSettings?.employmentLinkUrl && (
              <a
                href={siteSettings.employmentLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
              >
                रोजगार और निर्माण
              </a>
            )}

            {/* External Client Logging Link */}
            {siteSettings?.clientLoggingUrl && (
              <a
                href={siteSettings.clientLoggingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
              >
                क्लाइंट लॉगिंग
              </a>
            )}

            {/* Admin Panel Link (if admin) */}
            {isAdmin && (
              <Link
                to="/admin"
                className="px-4 py-2 text-base font-semibold bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/30 text-accent hover:bg-accent/20 rounded-md transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md"
                activeProps={{ className: 'bg-accent/20 border-accent/50' }}
              >
                <ShieldCheck className="h-4 w-4" />
                Admin Panel
              </Link>
            )}

            {/* Login/Logout Button */}
            <Button
              onClick={handleAuth}
              disabled={isLoggingIn}
              variant={isAuthenticated ? 'outline' : 'default'}
              className="ml-2"
            >
              {isLoggingIn ? 'लॉग इन...' : isAuthenticated ? 'लॉग आउट' : 'लॉग इन'}
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-foreground hover:bg-muted rounded-md"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
                activeProps={{ className: 'text-primary bg-muted' }}
              >
                {item.label}
              </Link>
            ))}
            
            {siteSettings?.employmentLinkUrl && (
              <a
                href={siteSettings.employmentLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
              >
                रोजगार और निर्माण
              </a>
            )}

            {siteSettings?.clientLoggingUrl && (
              <a
                href={siteSettings.clientLoggingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
              >
                क्लाइंट लॉगिंग
              </a>
            )}

            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-3 text-base font-semibold bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/30 text-accent hover:bg-accent/20 rounded-md transition-all duration-200"
                activeProps={{ className: 'bg-accent/20 border-accent/50' }}
              >
                <ShieldCheck className="h-4 w-4" />
                Admin Panel
              </Link>
            )}

            <div className="px-4 pt-2">
              <Button
                onClick={handleAuth}
                disabled={isLoggingIn}
                variant={isAuthenticated ? 'outline' : 'default'}
                className="w-full"
              >
                {isLoggingIn ? 'लॉग इन...' : isAuthenticated ? 'लॉग आउट' : 'लॉग इन'}
              </Button>
            </div>
          </nav>
        )}
      </div>

      {/* Google Translate Widget */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-2">
          <div id="google_translate_element" className="text-sm"></div>
        </div>
      </div>
    </header>
  );
}
