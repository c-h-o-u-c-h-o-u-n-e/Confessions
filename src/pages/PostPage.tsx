import React, { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useQuery, useAuth } from '@animaapp/playground-react-sdk';
import { Badge } from '@/components/ui/badge';
import PaywallOverlay from '@/components/PaywallOverlay';
import AudioPlayer from '@/components/AudioPlayer';
import RelatedPosts from '@/components/RelatedPosts';
import { useToast } from '@/hooks/use-toast';

const PostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { isAnonymous } = useAuth();
  const { toast } = useToast();
  const [showPaywall, setShowPaywall] = useState(false);

  const { data: posts, isPending, error } = useQuery('BlogPost', {
    where: { slug },
  });

  const post = posts && posts.length > 0 ? posts[0] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (post && post.category === 'premium' && isAnonymous) {
      setShowPaywall(true);
    }
  }, [post, isAnonymous]);

  if (isPending) {
    return (
      <div className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="text-body text-gray-200">Chargement du billet...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="text-body text-red-500">Erreur: {error.message}</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return <Navigate to="/" replace />;
  }

  const handlePaywallClose = () => {
    setShowPaywall(false);
    toast({
      title: 'Abonnement activé',
      description: 'Vous avez maintenant accès à tous les contenus premium.',
    });
  };

  const handleAudioPaywall = () => {
    setShowPaywall(true);
  };

  const isPremiumLocked = post.category === 'premium' && isAnonymous;

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(date));
  };

  return (
    <div className="w-full py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12 lg:gap-16">
          {/* Main content - takes full available width */}
          <article className="space-y-8 min-w-0">
            <div className="space-y-4">
              <Badge
                variant={post.category === 'free' ? 'secondary' : 'default'}
                className={`serif text-xs px-4 py-1.5 rounded-full font-medium ${
                  post.category === 'free'
                    ? 'bg-secondary/20 text-secondary-foreground border border-secondary/40'
                    : 'bg-primary/15 text-primary border border-primary/40'
                }`}
              >
                {post.category === 'free' ? 'Confidence offerte' : 'Confidence intime'}
              </Badge>

              <h1 className="script text-5xl lg:text-6xl text-primary leading-tight">{post.title}</h1>

              <div className="flex items-center space-x-4 handwriting text-lg text-primary/80">
                <span>{post.author}</span>
                <span>•</span>
                <span>{formatDate(post.date)}</span>
              </div>
            </div>

            {/* Image with pink frame */}
            <div className="relative bg-primary/30 p-6 lg:p-8 rounded-lg">
              {/* Punaise rose foncé */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-7 h-7 bg-[hsl(352,80%,45%)] rounded-full shadow-md z-10" />
              <img
                src={post.image}
                alt={post.imageAlt}
                loading="lazy"
                className="w-full h-auto rounded-sm object-cover"
              />
            </div>

            {post.audioUrl && (
              <AudioPlayer
                audioUrl={post.audioUrl}
                isPremium={post.category === 'premium'}
                isSubscribed={!isAnonymous}
                onPaywallTrigger={handleAudioPaywall}
              />
            )}

            <div
              className={`space-y-6 text-lg text-foreground/80 leading-relaxed ${
                isPremiumLocked ? 'blur-sm pointer-events-none' : ''
              }`}
            >
              {post.content.split('\n\n').map((paragraph: string, index: number) => (
                <p key={index}>
                  {paragraph.split('\n').map((line: string, lineIndex: number) => (
                    lineIndex === 0 ? line : <React.Fragment key={lineIndex}>
                      <br />
                      {line}
                    </React.Fragment>
                  ))}
                </p>
              ))}
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                ex ea commodo consequat.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
                laborum.
              </p>
            </div>
          </article>

          {/* Sidebar with related posts - sticky on large screens */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <RelatedPosts currentPostId={post.id} />
          </aside>
        </div>
      </div>

      {showPaywall && <PaywallOverlay onSubscribe={handlePaywallClose} />}
    </div>
  );
};

export default PostPage;
