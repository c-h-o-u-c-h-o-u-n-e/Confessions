import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@animaapp/playground-react-sdk';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Upload, Loader2 } from 'lucide-react';
import CustomAudioPlayer from '@/components/CustomAudioPlayer';
import xIcon from '../public/icons/x.svg';
import gsap from 'gsap';

// Function to generate slug from title
const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    // Remove accents/diacritics
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    // Replace spaces with hyphens
    .replace(/\s+/g, '-')
    // Remove apostrophes, commas, and periods
    .replace(/[',.]/g, '')
    // Remove any other special characters
    .replace(/[^a-z0-9-]/g, '')
    // Remove consecutive hyphens
    .replace(/-+/g, '-')
    // Remove leading and trailing hyphens
    .replace(/^-+|-+$/g, '');
};

const EditPostPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isNewPost = !id;

  const { data: posts, isPending: isLoadingPost } = useQuery('BlogPost', id || '');
  const post = Array.isArray(posts) ? posts[0] : posts;
  
  const { create, update, isPending: isMutating } = useMutation('BlogPost');

  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    image: '',
    imageAlt: '',
    author: '',
    date: new Date().toISOString().split('T')[0],
    slug: '',
    category: 'free',
    confidenceCategory: '',
    content: '',
    audioUrl: '',
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isUploadingAudio, setIsUploadingAudio] = useState(false);

  useEffect(() => {
    if (post && !Array.isArray(post)) {
      setFormData({
        title: post.title,
        excerpt: post.excerpt,
        image: post.image,
        imageAlt: post.imageAlt,
        author: post.author,
        date: new Date(post.date).toISOString().split('T')[0],
        slug: post.slug,
        category: post.category,
        confidenceCategory: post.confidenceCategory || '',
        content: post.content,
        audioUrl: post.audioUrl || '',
      });
      setImagePreview(post.image);
    }
  }, [post]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          title: 'Erreur',
          description: 'Veuillez sélectionner un fichier image valide.',
          variant: 'destructive',
        });
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAudioSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('audio/')) {
        toast({
          title: 'Erreur',
          description: 'Veuillez sélectionner un fichier audio valide.',
          variant: 'destructive',
        });
        return;
      }
      setAudioFile(file);
    }
  };

  const uploadToCloudinary = async (file: File, resourceType: 'image' | 'video' | 'raw' | 'auto' = 'auto'): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'belle-monroe'); // Using your unsigned upload preset
    
    const cloudName = 'dv60vvlcs';
    const url = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;
    
    const response = await fetch(url, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Upload failed');
    }
    
    const data = await response.json();
    return data.secure_url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let imageUrl = formData.image;
      let audioUrl = formData.audioUrl;

      // Upload image if a new file was selected
      if (imageFile) {
        setIsUploadingImage(true);
        try {
          imageUrl = await uploadToCloudinary(imageFile, 'image');
        } catch (err) {
          toast({
            title: 'Erreur',
            description: "Échec de l'upload de l'image.",
            variant: 'destructive',
          });
          setIsUploadingImage(false);
          return;
        }
        setIsUploadingImage(false);
      }

      // Upload audio if a new file was selected
      if (audioFile) {
        setIsUploadingAudio(true);
        try {
          audioUrl = await uploadToCloudinary(audioFile, 'video'); // Cloudinary uses 'video' for audio files
        } catch (err) {
          toast({
            title: 'Erreur',
            description: "Échec de l'upload de l'audio.",
            variant: 'destructive',
          });
          setIsUploadingAudio(false);
          return;
        }
        setIsUploadingAudio(false);
      }

      const postData = {
        ...formData,
        image: imageUrl,
        audioUrl: audioUrl,
        date: new Date(formData.date),
      };

      if (isNewPost) {
        await create(postData);
        toast({
          title: 'Billet créé',
          description: 'Le billet a été créé avec succès.',
        });
      } else {
        await update(id!, postData);
        toast({
          title: 'Billet mis à jour',
          description: 'Le billet a été mis à jour avec succès.',
        });
      }

      navigate('/admin');
    } catch (err) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la sauvegarde.',
        variant: 'destructive',
      });
    }
  };

  const handleCancel = () => {
    navigate('/admin');
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview('');
    setFormData({ ...formData, image: '' });
  };

  const removeAudio = () => {
    setAudioFile(null);
    setFormData({ ...formData, audioUrl: '' });
  };

  if (isLoadingPost && !isNewPost) {
    return (
      <div className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="text-body text-gray-200">Chargement du billet...</p>
        </div>
      </div>
    );
  }

  const isUploading = isUploadingImage || isUploadingAudio;
  const isProcessing = isMutating || isUploading;

  return (
    <div className="w-4/5 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">

        <Card className="border-0">
          <CardHeader>
            <CardTitle className="text-h2">Identification de la publication</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">❤ TITRE ❤</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => {
                      const newTitle = e.target.value;
                      const newSlug = generateSlug(newTitle);
                      setFormData({ 
                        ...formData, 
                        title: newTitle,
                        slug: newSlug
                      });
                    }}
                    required
                    disabled={isProcessing}
                    className="bg-surface border-2 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">❤ URL ❤</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    required
                    disabled={isProcessing}
                    className="bg-surface border-2 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="author">❤ AUTEURE ❤</Label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    required
                    disabled={isProcessing}
                    className="bg-surface border-2 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">❤ DATE DE PUBLICATION ❤</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                    disabled={isProcessing}
                    className="bg-surface border-2 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">❤ PUBLIC ❤</Label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="flex h-9 w-full rounded-md border-2 border-input bg-surface px-3 py-1 text-sm"
                    required
                    disabled={isProcessing}
                  >
                    <option value="free">Disponible à tous</option>
                    <option value="premium">Disponible aux membres</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confidenceCategory">❤ CATÉGORIE ❤</Label>
                  <select
                    id="confidenceCategory"
                    value={formData.confidenceCategory || ''}
                    onChange={(e) => setFormData({ ...formData, confidenceCategory: e.target.value })}
                    className="flex h-9 w-full rounded-md border-2 border-input bg-surface px-3 py-1 text-sm"
                    disabled={isProcessing}
                  >
                    <option value="">Aucune</option>
                    <option value="journal-intime">Journal intime</option>
                    <option value="murmures">Murmures</option>
                    <option value="scene-privee">Scène privée</option>
                    <option value="regards-indiscrets">Regards indiscrets</option>
                  </select>
                </div>
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <Label>❤ IMAGE ASSOCIÉE ❤</Label>
                {imagePreview ? (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <Button
                      type="button"
                      onClick={removeImage}
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 p-0 bg-transparent hover:bg-transparent group"
                      disabled={isProcessing}
                      onMouseEnter={(e) => {
                        const img = e.currentTarget.querySelector('img');
                        if (img) gsap.to(img, { opacity: 1, duration: 0.3, ease: "power2.out" });
                      }}
                      onMouseLeave={(e) => {
                        const img = e.currentTarget.querySelector('img');
                        if (img) gsap.to(img, { opacity: 0.8, duration: 0.3, ease: "power2.out" });
                      }}
                    >
                      <img src={xIcon} alt="Remove" width={20} height={20} className="text-destructive opacity-80" style={{ filter: "invert(17%) sepia(9%) saturate(1094%) hue-rotate(314deg) brightness(94%) contrast(88%)" }} />
                    </Button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Upload size={48} className="mx-auto mb-4 text-gray-400" />
                    <Label
                      htmlFor="image-upload"
                      className="cursor-pointer text-accent hover:underline"
                    >
                      Cliquez pour télécharger une image
                    </Label>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                      disabled={isProcessing}
                    />
                    <p className="text-caption text-gray-400 mt-2">
                      JPG, PNG, WebP (max 10MB)
                    </p>
                  </div>
                )}
                {isUploadingImage && (
                  <div className="flex items-center justify-center gap-2 text-accent">
                    <Loader2 size={20} className="animate-spin" />
                    <span>Upload de l'image en cours...</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="imageAlt">❤ TEXTE ALTERNATIF DE L'IMAGE ❤</Label>
                <Input
                  id="imageAlt"
                  value={formData.imageAlt}
                  onChange={(e) => setFormData({ ...formData, imageAlt: e.target.value })}
                  required
                  disabled={isProcessing}
                  className="bg-surface border-2 border-border"
                />
              </div>

              {/* Audio Upload */}
              <div className="space-y-2">
                <Label>❤ FICHIER AUDIO ❤</Label>
                {(audioFile || formData.audioUrl) ? (
                  <div className="flex flex-col p-4 border-2 border-border rounded-lg bg-surface">
                    <div className="flex flex-col">
                      <div className="flex items-center justify-between">
                        <CustomAudioPlayer 
                          src={audioFile ? URL.createObjectURL(audioFile) : formData.audioUrl} 
                          className="w-full"
                        />
                        <Button
                          type="button"
                          onClick={removeAudio}
                          variant="ghost"
                          size="icon"
                          className="ml-2 p-0 bg-transparent hover:bg-transparent group"
                          disabled={isProcessing}
                          onMouseEnter={(e) => {
                            const img = e.currentTarget.querySelector('img');
                            if (img) gsap.to(img, { opacity: 1, duration: 0.3, ease: "power2.out" });
                          }}
                          onMouseLeave={(e) => {
                            const img = e.currentTarget.querySelector('img');
                            if (img) gsap.to(img, { opacity: 0.8, duration: 0.3, ease: "power2.out" });
                          }}
                        >
                          <img src={xIcon} alt="Remove" width={20} height={20} className="text-destructive opacity-80" style={{ filter: "invert(17%) sepia(9%) saturate(1094%) hue-rotate(314deg) brightness(94%) contrast(88%)" }} />
                        </Button>
                      </div>
                      <span className="text-body mt-2 ml-[-2px]">
                        {audioFile ? audioFile.name : 'Fichier audio existant'}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Upload size={48} className="mx-auto mb-4 text-gray-400" />
                    <Label
                      htmlFor="audio-upload"
                      className="cursor-pointer text-accent hover:underline"
                    >
                      Cliquez pour télécharger un fichier audio
                    </Label>
                    <input
                      id="audio-upload"
                      type="file"
                      accept="audio/*"
                      onChange={handleAudioSelect}
                      className="hidden"
                      disabled={isProcessing}
                    />
                    <p className="text-caption text-gray-400 mt-2">
                      MP3, WAV, OGG (max 50MB)
                    </p>
                  </div>
                )}
                {isUploadingAudio && (
                  <div className="flex items-center justify-center gap-2 text-accent">
                    <Loader2 size={20} className="animate-spin" />
                    <span>Upload de l'audio en cours...</span>
                  </div>
                )}
              </div>

              {/* Excerpt */}
              <div className="space-y-2">
                <Label htmlFor="excerpt">❤ EXTRAIT ❤</Label>
                <textarea
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  required
                  rows={3}
                  disabled={isProcessing}
                  className="flex w-full rounded-md border-2 border-input bg-surface px-3 py-2 text-sm"
                />
              </div>

              {/* Content */}
              <div className="space-y-2">
                <Label htmlFor="content">❤ CONTENU DE LA CONFIDENCE ❤</Label>
                <textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  required
                  rows={15}
                  disabled={isProcessing}
                  className="flex w-full rounded-md border-2 border-input bg-surface px-3 py-2 text-sm resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={isProcessing}
                  className="bg-primary text-primary-foreground hover:bg-[hsl(352,68%,40%)]"
                >
                  {isNewPost ? 'Créer' : 'Mettre à jour'}
                </Button>
                <Button
                  type="button"
                  onClick={handleCancel}
                  variant="outline"
                  disabled={isProcessing}
                  className="border-border"
                >
                  Annuler
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EditPostPage;
