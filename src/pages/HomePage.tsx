import { useState, useEffect } from 'react';
import { useQuery } from '@animaapp/playground-react-sdk';
import HeroFeaturedPost from '../components/HeroFeaturedPost';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import TimelineView from '../components/TimelineView';
import { Button } from '@/components/ui/button';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [visiblePosts, setVisiblePosts] = useState(6);

  const { data: posts, isPending, error } = useQuery('BlogPost', {
    orderBy: { date: 'desc' },
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (isPending) {
    return (
      <div className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="text-body text-gray-200">Chargement des confidences...</p>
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

  if (!posts || posts.length === 0) {
    return (
      <div className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="text-body text-gray-200">Aucune confidence disponible.</p>
        </div>
      </div>
    );
  }

  const featuredPost = posts[0];

  const filteredPosts = posts.slice(1).filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      categoryFilter === 'all' ||
      (categoryFilter === 'free' && post.category === 'free') ||
      (categoryFilter === 'premium' && post.category === 'premium');

    return matchesSearch && matchesCategory;
  });

  const displayedPosts = filteredPosts.slice(0, visiblePosts);

  const loadMore = () => {
    setVisiblePosts((prev) => prev + 6);
  };

  return (
    <div className="w-full">
      <HeroFeaturedPost post={featuredPost} />

      <section className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <TimelineView posts={displayedPosts} />

          {displayedPosts.length < filteredPosts.length && (
            <div className="flex justify-center mt-16">
              <Button
                onClick={loadMore}
                className="bg-primary text-primary-foreground hover:bg-[hsl(352,68%,40%)]"
              >
                Voir plus
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
