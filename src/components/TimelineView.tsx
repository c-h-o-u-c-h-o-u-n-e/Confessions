import { Link } from 'react-router-dom';

interface TimelineViewProps {
  posts: Array<{
    id: string;
    title: string;
    image: string;
    imageAlt: string;
    date: Date;
    slug: string;
    category?: string;
    confidenceCategory?: string;
    excerpt: string;
    author: string;
  }>;
}

const TimelineView = ({ posts }: TimelineViewProps) => {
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

  return (
    <div className="relative max-w-6xl mx-auto">
      {/* Items de timeline */}
      <div className="space-y-16">
        {posts.map((post, index) => {
          const isLeft = index % 2 === 0;
          const categoryLabel = getCategoryLabel(post.confidenceCategory);

          return (
            <div key={post.id} className="relative">
              <div className={`grid grid-cols-2 gap-16 items-center ${isLeft ? '' : 'direction-rtl'}`}>
                {/* Date et catégorie */}
                <div className={`${isLeft ? 'text-right pr-8 rotate-[2deg]' : 'text-left pl-8 -rotate-[2deg]'}`}>
                  {/* Citation */}
                  <div className="relative mb-4">
                    <div className={`absolute ${isLeft ? 'right-0' : 'left-0'} top-0 bottom-0 w-1 bg-gradient-to-b from-primary/60 to-primary/20 rounded-full`} />
                    <p className={`serif text-lg text-foreground/75 leading-relaxed ${isLeft ? 'pr-4 text-right' : 'pl-4'}`}>
                      {post.excerpt}
                    </p>
                  </div>

                  <div className={`flex items-center space-x-3 handwriting text-lg text-primary/90 mb-16 ${isLeft ? 'justify-end pr-4' : 'pl-4'}`}>
                    <span className="opacity-50">—</span>
                    <span>{post.author}</span>
                  </div>

                  <div className="handwriting text-2xl text-primary/90 mb-2">
                    {formatDate(post.date)}
                  </div>
                  {categoryLabel && (
                    <div className="handwriting text-xl text-primary/70">
                      {categoryLabel}
                    </div>
                  )}
                </div>

                {/* Polaroid */}
                <Link
                  to={`/blog/${post.slug}`}
                  className={`block cursor-pointer ${isLeft ? '' : 'col-start-1 row-start-1'}`}
                >
                  <div className={`relative bg-primary/30 p-6 rounded-sm shadow-lg ${isLeft ? 'rotate-[2deg]' : '-rotate-[2deg]'} transition-transform duration-[400ms] hover:scale-105`}>
                    {/* Punaise rose foncé */}
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-5 h-5 bg-[hsl(352,80%,45%)] rounded-full shadow-md z-10" />
                    <div className="relative overflow-hidden rounded-sm max-h-[284px]">
                      <img
                        src={post.image}
                        alt={post.imageAlt}
                        loading="lazy"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                    {/* Titre manuscrit en bas de la photo - toujours espace pour 2 lignes */}
                    <div className="mt-4 h-[4.5rem] flex items-center justify-center">
                      <h3 className="script text-2xl text-primary leading-tight font-medium text-center">
                        {post.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimelineView;
