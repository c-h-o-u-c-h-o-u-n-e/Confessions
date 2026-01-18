import { useState, useEffect } from 'react';
import { useQuery } from '@animaapp/playground-react-sdk';
import SearchBar from '../components/SearchBar';
import PostCard from '../components/PostCard';
import { Button } from '@/components/ui/button';

const SubscriberPosts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [visiblePosts, setVisiblePosts] = useState(6);

  const { data: posts, isPending, error } = useQuery('BlogPost', {
    where: { category: 'premium' },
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

  const filteredPosts = (posts || []).filter((post) => {
    return (
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const displayedPosts = filteredPosts.slice(0, visiblePosts);

  const loadMore = () => {
    setVisiblePosts((prev) => prev + 6);
  };

  return (
    <div className="w-full py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <h1 className="text-h1 text-foreground mb-8">Confidences intimes</h1>

        <div className="mb-12">
          <SearchBar onSearch={setSearchQuery} />
        </div>

        <div className="flex flex-col gap-8 mb-12">
          {displayedPosts.map((post, index) => (
            <PostCard key={post.id} post={post} index={index} />
          ))}
        </div>

        {displayedPosts.length < filteredPosts.length && (
          <div className="flex justify-center">
            <Button
              onClick={loadMore}
              className="bg-primary text-primary-foreground hover:bg-[hsl(352,68%,40%)]"
            >
              Voir plus
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriberPosts;
