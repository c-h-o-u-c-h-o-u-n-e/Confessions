import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@animaapp/playground-react-sdk';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import logoImg from '/src/public/images/logo.png';

const Header = () => {
  const { user, isAnonymous, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Accueil', path: '/' },
    { label: 'À propos', path: '/a-propos' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* User icon above the logo */}
      <div className="w-full bg-transparent pt-4">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-end">
            {!isAnonymous && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center space-x-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary rounded-full">
                    <Avatar>
                      <AvatarImage src={user.profilePictureUrl} alt={user.name} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {user.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="mb-2 glass-card">
                  <DropdownMenuItem className="cursor-pointer">
                    Profil
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link to="/admin">Admin</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={logout}
                    className="cursor-pointer"
                  >
                    Déconnexion
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/connexion">
                  <Button
                    variant="ghost"
                    className="serif text-base bg-transparent text-foreground border border-primary hover:bg-primary/10"
                  >
                    Connexion
                  </Button>
                </Link>
                <Link to="/inscription">
                  <Button className="serif text-base btn-premium text-primary-foreground">
                    S'abonner
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Header avec logo aligné à gauche - sans bordure ni ombre */}
      <header className="w-full bg-transparent pt-4 pb-8">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-center">
            <Link to="/" className="block w-full">
              <img
                src={logoImg}
                alt="Les Confidences d'Amandine"
                className="w-full h-auto max-h-96 object-contain opacity-90"
              />
            </Link>
          </div>
        </div>
      </header>

    </>
  );
};

export default Header;
