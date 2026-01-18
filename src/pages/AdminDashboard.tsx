import { useQuery, useMutation, useAuth } from '@animaapp/playground-react-sdk';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Trash2, Edit2, Plus } from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, isPending: isAuthPending } = useAuth({ requireAuth: true });
  const { data: posts, isPending: isPostsPending, error } = useQuery('BlogPost', {
    orderBy: { date: 'desc' },
  });
  const { remove, isPending: isMutating } = useMutation('BlogPost');
  const { toast } = useToast();

  if (isAuthPending) {
    return (
      <div className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="text-body text-gray-200">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  if (isPostsPending) {
    return (
      <div className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="text-body text-gray-200">Chargement des billets...</p>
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

  const handleEdit = (postId: string) => {
    navigate(`/admin/edit/${postId}`);
  };

  const handleCreate = () => {
    navigate('/admin/new');
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce billet ?')) return;

    try {
      await remove(id);
      toast({
        title: 'Billet supprimé',
        description: 'Le billet a été supprimé avec succès.',
      });
    } catch (err) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la suppression.',
        variant: 'destructive',
      });
    }
  };


  return (
    <div className="w-full py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-h1 text-foreground">Administration</h1>
          <Button
            onClick={handleCreate}
            className="bg-primary text-primary-foreground hover:bg-[hsl(352,68%,40%)]"
          >
            <Plus size={20} className="mr-2" />
            Nouveau billet
          </Button>
        </div>

        <Separator className="mb-8" />

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-h3">Total billets</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-h1 text-accent">{posts?.length || 0}</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-h3">Billets gratuits</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-h1 text-accent">
                {posts?.filter((p) => p.category === 'free').length || 0}
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-h3">Billets premium</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-h1 text-accent">
                {posts?.filter((p) => p.category === 'premium').length || 0}
              </p>
            </CardContent>
          </Card>
        </div>


        {/* Posts List */}
        <div className="space-y-4">
          <h2 className="text-h2 text-foreground mb-6">Liste des billets</h2>
          {posts?.map((post) => (
            <Card key={post.id} className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-h3 text-foreground mb-2">{post.title}</h3>
                    <p className="text-body text-gray-300 mb-4">{post.excerpt}</p>
                    <div className="flex items-center space-x-4 text-caption text-gray-400">
                      <span>{post.author}</span>
                      <span>•</span>
                      <span>
                        {new Intl.DateTimeFormat('fr-FR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        }).format(new Date(post.date))}
                      </span>
                      <span>•</span>
                      <span className={post.category === 'free' ? 'text-secondary' : 'text-primary'}>
                        {post.category === 'free' ? 'Gratuit' : 'Premium'}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      onClick={() => handleEdit(post.id)}
                      variant="outline"
                      size="icon"
                      disabled={isMutating}
                      className="border-border"
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      onClick={() => handleDelete(post.id)}
                      variant="outline"
                      size="icon"
                      disabled={isMutating}
                      className="border-border text-destructive hover:text-destructive"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
