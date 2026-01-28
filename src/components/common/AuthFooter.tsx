'use client';

import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface AuthFooterProps {
  className?: string;
}

const AuthFooter = ({ className = '' }: AuthFooterProps) => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-of-service' },
    { label: 'Help Center', href: '/help' },
    { label: 'Contact Support', href: '/contact' },
  ];

  const supportChannels = [
    {
      icon: 'PhoneIcon',
      label: '1-800-AGRO-HUB',
      href: 'tel:1-800-2476-482',
    },
    {
      icon: 'EnvelopeIcon',
      label: 'support@agrosupplyhub.com',
      href: 'mailto:support@agrosupplyhub.com',
    },
  ];

  return (
    <footer className={`w-full bg-card border-t border-border mt-auto ${className}`}>
      <div className="container mx-auto px-lg md:px-xl py-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl mb-xl">
          <div>
            <h3 className="text-sm font-heading font-semibold text-foreground mb-md">
              Need Help?
            </h3>
            <div className="space-y-sm">
              {supportChannels.map((channel, index) => (
                <a
                  key={index}
                  href={channel.href}
                  className="flex items-center gap-2 text-caption text-muted-foreground hover:text-primary transition-smooth focus-ring rounded-sm"
                >
                  <Icon name={channel.icon as any} size={16} />
                  <span>{channel.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-heading font-semibold text-foreground mb-md">
              Quick Links
            </h3>
            <nav className="space-y-sm" aria-label="Footer navigation">
              {footerLinks.slice(0, 2).map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="block text-caption text-muted-foreground hover:text-primary transition-smooth focus-ring rounded-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-sm font-heading font-semibold text-foreground mb-md">
              Support
            </h3>
            <nav className="space-y-sm" aria-label="Support navigation">
              {footerLinks.slice(2).map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="block text-caption text-muted-foreground hover:text-primary transition-smooth focus-ring rounded-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-lg border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-md">
            <div className="flex items-center gap-2">
              <Icon name="ShieldCheckIcon" size={20} className="text-success" />
              <p className="text-caption text-muted-foreground">
                © {currentYear} AgroSupplyHub. All rights reserved.
              </p>
            </div>

            <div className="flex items-center gap-md">
              <span className="text-caption text-muted-foreground">
                Serving agricultural professionals since 2024
              </span>
            </div>
          </div>

          <div className="mt-md text-center md:text-left">
            <p className="text-caption text-muted-foreground">
              Trusted platform for quality agricultural supplies, hardware, and construction materials.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AuthFooter;