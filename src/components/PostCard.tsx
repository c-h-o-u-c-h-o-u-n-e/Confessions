import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PostCardProps {
  post: {
    id: string;
    title: string;
    excerpt: string;
    image: string;
    imageAlt: string;
    author: string;
    date: Date;
    category: string;
    slug: string;
  };
  index: number;
}

const PostCard = ({ post }: PostCardProps) => {

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(date));
  };

  return (
    <Link to={`/blog/${post.slug}`} className="block group">
      <Card
        className="bg-white text-card-foreground cursor-pointer overflow-hidden h-full rounded-lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-0">
          <CardHeader className="p-6 relative bg-primary/30">
            {/* Punaise rose foncé */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-5 h-5 bg-[hsl(352,80%,45%)] rounded-full shadow-md z-10" />
            <div className="relative w-full h-64 md:h-full rounded-sm overflow-hidden">
              <img
                src={post.image}
                alt={post.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </CardHeader>

          <div className="flex flex-col relative">
            <CardContent className="p-8 lg:p-10 flex-1 flex flex-col space-y-6">
              {/* Date et badge */}
              <div className="flex items-center justify-between flex-wrap gap-3">
                <span className="handwriting text-lg text-primary/80">
                  {formatDate(post.date)}
                </span>
                <Badge
                  variant={post.category === 'free' ? 'secondary' : 'default'}
                  className={`serif text-xs px-4 py-1.5 rounded-full font-medium transition-all ${
                    post.category === 'free'
                      ? 'bg-secondary/20 text-secondary-foreground border border-secondary/40'
                      : 'bg-primary/15 text-primary border border-primary/40'
                  }`}
                >
                  {post.category === 'free' ? 'Confidence offerte' : 'Confidence intime'}
                </Badge>
              </div>

              {/* Titre romantique */}
              <h3 className="script text-3xl lg:text-4xl text-primary leading-tight font-medium">
                {post.title}
              </h3>

              {/* Extrait élégant */}
              <p className="serif text-lg text-foreground/70 flex-1 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </CardContent>

            <CardFooter className="px-8 lg:px-10 pb-8 pt-0">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center space-x-3 handwriting text-lg text-primary/90">
                  <span className="opacity-40">—</span>
                  <span>{post.author}</span>
                </div>

                {/* Flèche de lecture */}
                <div className="text-primary/60">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </CardFooter>
          </div>
        </div>

      </Card>
    </Link>
  );
};

export default PostCard;
