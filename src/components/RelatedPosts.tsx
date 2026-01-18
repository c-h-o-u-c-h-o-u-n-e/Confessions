import { Link } from 'react-router-dom';
import { useQuery } from '@animaapp/playground-react-sdk';
import { Badge } from '@/components/ui/badge';

interface RelatedPostsProps {
  currentPostId: string;
}

const RelatedPosts = ({ currentPostId }: RelatedPostsProps) => {
  const { data: posts, isPending } = useQuery('BlogPost', {
    limit: 4,
  });

  if (isPending || !posts) {
    return null;
  }

  // Filter out current post and limit to 3 suggestions
  const relatedPosts = posts
    .filter((post) => post.id !== currentPostId)
    .slice(0, 3);

  if (relatedPosts.length === 0) {
    return null;
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(date));
  };

  return (
    <div className="space-y-6">
      <h3 className="script text-3xl text-primary">
        Autres confidences
      </h3>

      <div className="space-y-6">
        {relatedPosts.map((post) => (
          <Link
            key={post.id}
            to={`/blog/${post.slug}`}
            className="block group"
          >
            <div className="bg-white rounded-lg overflow-hidden border-2 border-primary/20">
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-primary/30 p-4">
                {/* Punaise rose foncé */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[hsl(352,80%,45%)] rounded-full shadow-md z-10" />
                <div className="relative h-full rounded-sm overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="handwriting text-sm text-primary/80">
                    {formatDate(post.date)}
                  </span>
                  <Badge
                    variant={post.category === 'free' ? 'secondary' : 'default'}
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      post.category === 'free'
                        ? 'bg-secondary/20 text-secondary-foreground border border-secondary/40'
                        : 'bg-primary/15 text-primary border border-primary/40'
                    }`}
                  >
                    {post.category === 'free' ? 'Offerte' : 'Intime'}
                  </Badge>
                </div>

                <h4 className="script text-xl text-primary line-clamp-2">
                  {post.title}
                </h4>

                <p className="serif text-sm text-foreground/70 line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedPosts;
