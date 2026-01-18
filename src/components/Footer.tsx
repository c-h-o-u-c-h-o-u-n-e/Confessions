import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const legalLinks = [
    { label: 'Mentions légales', path: '/mentions-legales' },
    { label: 'Conditions générales', path: '/conditions' },
    { label: 'Politique de confidentialité', path: '/confidentialite' },
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', url: '#' },
    { icon: Twitter, label: 'Twitter', url: '#' },
    { icon: Instagram, label: 'Instagram', url: '#' },
    { icon: Linkedin, label: 'LinkedIn', url: '#' },
  ];

  return (
    <footer className="w-full border-t border-border bg-background">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Legal Links */}
          <div className="flex flex-wrap justify-center md:justify-start space-x-6 text-caption text-gray-300">
            {legalLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-accent hover:underline transition-all duration-150 ease-out"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-caption text-gray-300">
            © {currentYear} BlogPremium. Tous droits réservés.
          </div>

          {/* Social Media Icons */}
          <div className="flex space-x-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  className="text-gray-300 hover:text-accent transition-all duration-150 ease-out"
                >
                  <Icon size={32} strokeWidth={1.5} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
