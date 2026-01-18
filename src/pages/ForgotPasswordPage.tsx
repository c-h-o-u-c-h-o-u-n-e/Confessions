import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulation d'envoi d'email de récupération
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setEmailSent(true);
      toast({
        title: 'Email envoyé',
        description: 'Vérifiez votre boîte mail pour réinitialiser votre mot de passe',
      });
    } catch (error) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue. Veuillez réessayer',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-20rem)] flex items-center justify-center py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8 max-w-md">
        <Card className="bg-card border-border">
          <CardHeader className="space-y-1">
            <CardTitle className="text-h2 text-center text-foreground">
              Mot de passe oublié
            </CardTitle>
            <CardDescription className="text-center text-gray-200">
              {emailSent
                ? 'Consultez votre boîte mail'
                : 'Entrez votre email pour réinitialiser votre mot de passe'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {emailSent ? (
              <div className="space-y-4 text-center">
                <p className="text-body text-gray-200">
                  Un email de réinitialisation a été envoyé à <strong className="text-foreground">{email}</strong>
                </p>
                <p className="text-sm text-gray-300">
                  Si vous ne recevez pas d'email dans les prochaines minutes, vérifiez votre dossier spam ou
                  réessayez avec une autre adresse.
                </p>
                <Button
                  onClick={() => setEmailSent(false)}
                  variant="ghost"
                  className="text-accent hover:bg-muted"
                >
                  Renvoyer un email
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-surface text-surface-foreground border-border focus:ring-accent focus:border-accent"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-[hsl(352,68%,40%)]"
                  disabled={isLoading}
                >
                  {isLoading ? 'Envoi...' : 'Envoyer le lien de réinitialisation'}
                </Button>
              </form>
            )}
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <div className="text-sm text-center text-gray-200">
              <Link to="/connexion" className="text-accent hover:underline">
                Retour à la connexion
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
