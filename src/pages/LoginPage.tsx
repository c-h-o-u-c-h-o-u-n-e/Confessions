import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@animaapp/playground-react-sdk';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAnonymous } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!isAnonymous) {
      navigate('/');
    }
  }, [isAnonymous, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login();
      toast({
        title: 'Connexion réussie',
        description: 'Bienvenue dans l\'univers d\'Amandine',
      });
      navigate('/');
    } catch (error) {
      toast({
        title: 'Erreur de connexion',
        description: 'Vérifiez vos identifiants et réessayez',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-20rem)] flex items-center justify-center py-16 lg:py-24 bg-background relative">
      {/* Décoration d'arrière-plan */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 max-w-lg relative z-10">
        <Card className="bg-card border-2 border-border paper-texture journal-shadow">
          {/* Coin décoratif */}
          <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-accent shadow-lg" />

          <CardHeader className="space-y-3 pt-8">
            <CardTitle className="script text-5xl text-center text-primary">Connexion</CardTitle>
            <CardDescription className="serif text-lg text-center text-foreground/70">
              Accédez à vos confidences intimes
            </CardDescription>
            {/* Ligne décorative */}
            <div className="flex items-center justify-center space-x-3 pt-2">
              <div className="h-px w-12 bg-accent/40" />
              <div className="w-2 h-2 rounded-full bg-accent/60" />
              <div className="h-px w-12 bg-accent/40" />
            </div>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="email" className="serif text-base text-foreground">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="serif text-base bg-surface/50 text-surface-foreground border-2 border-border focus:ring-accent focus:border-accent rounded-sm py-3"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="password" className="serif text-base text-foreground">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="serif text-base bg-surface/50 text-surface-foreground border-2 border-border focus:ring-accent focus:border-accent rounded-sm py-3"
                />
              </div>
              <div className="flex justify-end">
                <Link
                  to="/mot-de-passe-oublie"
                  className="serif text-sm text-accent hover:underline decoration-2 underline-offset-4"
                >
                  Mot de passe oublié ?
                </Link>
              </div>
              <Button
                type="submit"
                className="w-full serif text-lg bg-primary text-primary-foreground border-2 border-primary journal-shadow py-6"
                disabled={isLoading}
              >
                {isLoading ? 'Connexion...' : 'Se connecter'}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 px-8 pb-8">
            <div className="h-px w-full bg-border" />
            <div className="serif text-base text-center text-foreground/70">
              Pas encore de compte ?{' '}
              <Link to="/inscription" className="text-accent hover:underline decoration-2 underline-offset-4 font-semibold">
                S'inscrire
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
