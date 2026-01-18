import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

interface TimelinePostCardProps {
  post: {
    id: string;
    title: string;
    image: string;
    imageAlt: string;
    date: Date;
    slug: string;
    category?: string;
    confidenceCategory?: string;
  };
  index: number;
}

const TimelinePostCard = ({ post, index }: TimelinePostCardProps) => {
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

  const rotation = index % 2 === 0 ? '-rotate-[3deg]' : 'rotate-[3deg]';
  const categoryLabel = getCategoryLabel(post.confidenceCategory);

  return (
    <div className="flex justify-center">
      <Link to={`/blog/${post.slug}`} className="block w-full max-w-md cursor-pointer">
        <div className={`relative bg-primary/30 p-6 rounded-sm shadow-lg ${rotation} transition-transform hover:scale-105`}>
          {/* Punaise rose foncé */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-5 h-5 bg-[hsl(352,80%,45%)] rounded-full shadow-md z-10" />
          <div className="relative overflow-hidden rounded-sm">
            <img
              src={post.image}
              alt={post.imageAlt}
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </div>
          {/* Titre manuscrit en bas de la photo */}
          <div className="mt-4 space-y-2">
            <h3 className="script text-2xl lg:text-3xl text-primary leading-tight font-medium text-center">
              {post.title}
            </h3>

            {/* Date et catégorie centrées avec coeur */}
            <div className="flex items-center justify-center gap-2">
              <div className="handwriting text-sm text-primary/80">
                {formatDate(post.date)}
              </div>
              {categoryLabel && (
                <>
                  <span className="text-primary/60">♥</span>
                  <div className="handwriting text-sm text-primary/80">
                    {categoryLabel}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default TimelinePostCard;
