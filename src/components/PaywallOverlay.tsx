import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Lock } from 'lucide-react';

interface PaywallOverlayProps {
  onSubscribe?: () => void;
}

const PaywallOverlay = ({ onSubscribe }: PaywallOverlayProps) => {
  return (
    <div className="absolute inset-0 backdrop-blur-md bg-background/80 flex items-center justify-center z-10">
      <div className="text-center px-8 py-12 max-w-md">
        <div className="mb-6 flex justify-center">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <Lock className="w-8 h-8 text-primary" />
          </div>
        </div>

        <h3 className="script text-3xl text-foreground mb-4">
          Confidence intime
        </h3>

        <p className="serif text-lg text-foreground/70 mb-8">
          Cette confidence est réservée aux abonnés. Abonnez-vous pour découvrir l'intégralité de mes confessions intimes.
        </p>

        <Link to="/inscription" onClick={onSubscribe}>
          <Button className="serif text-lg px-8 py-6 bg-primary text-primary-foreground border-2 border-primary journal-shadow">
            S'abonner maintenant
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default PaywallOverlay;
