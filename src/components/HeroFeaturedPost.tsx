import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HeroFeaturedPostProps {
  post: {
    id: string;
    title: string;
    excerpt: string;
    image: string;
    imageAlt: string;
    author: string;
    date: Date;
    slug: string;
    category?: string;
    confidenceCategory?: string;
  };
}

const HeroFeaturedPost = ({ post }: HeroFeaturedPostProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(date));
  };

  const getCategoryLabel = (confidenceCategory?: string) => {
    if (!confidenceCategory) return null;

    const labels: { [key: string]: string } = {
      'journal-intime': 'Journal intime',
      'murmures': 'Murmures',
      'scene-privee': 'Scène privée',
      'regards-indiscrets': 'Regards indiscrets',
    };

    return labels[confidenceCategory];
  };

  const categoryLabel = getCategoryLabel(post.confidenceCategory);

  return (
    <section className="w-full py-6 lg:py-8 relative">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-center max-w-7xl mx-auto">
          {/* Image avec effet polaroid romantique - cliquable */}
          <Link to={`/blog/${post.slug}`} className="block w-full cursor-pointer">
            <div className="relative bg-primary/30 p-8 rounded-sm shadow-lg -rotate-[4deg] transition-transform duration-[400ms] hover:scale-105">
              {/* Punaise rose foncé */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-7 h-7 bg-[hsl(352,80%,45%)] rounded-full shadow-md z-10" />
              <div className="relative overflow-hidden rounded-sm max-h-[354px]">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Titre manuscrit en bas de la photo - toujours espace pour 2 lignes */}
              <div className="mt-6 h-[6rem] flex items-center justify-center">
                <h1 className="script text-3xl lg:text-4xl text-primary leading-tight font-medium text-center">
                  {post.title}
                </h1>
              </div>
            </div>
          </Link>

          {/* Citation à droite */}
          <div className="flex flex-col justify-center space-y-8 -rotate-[4deg]">
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/60 to-primary/20 rounded-full" />
              <p className="serif text-3xl lg:text-4xl text-foreground/75 leading-relaxed pl-8">
                {post.excerpt}
              </p>
            </div>

            <div className="flex items-center space-x-3 handwriting text-3xl text-primary/90 pl-8 mb-8">
              <span className="opacity-50">—</span>
              <span>{post.author}</span>
            </div>
            
            <div className="pl-8">
              <div className="handwriting text-2xl text-primary/90 mb-2">
                {formatDate(post.date)}
              </div>
              {categoryLabel && (
                <div className="handwriting text-xl text-primary/70">
                  {categoryLabel}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroFeaturedPost;
