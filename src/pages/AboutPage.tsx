import { useEffect } from 'react';

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <article className="space-y-8">
          <h1 className="text-h1 text-foreground">À propos d'Amandine</h1>

          <div className="space-y-6 text-body text-gray-200">
            <p>
              Bienvenue dans mon univers intime. Je suis Amandine, et ce blog est mon espace de liberté où je
              partage mes confidences les plus sensuelles, mes expériences érotiques et mes fantasmes.
            </p>

            <p>
              À travers mes récits, mes images et mes capsules audio, je vous invite à explorer avec moi
              les plaisirs de la sensualité, la beauté du désir et l'intensité des rencontres intimes.
            </p>

            <h2 className="text-h2 text-foreground mt-8">Mes confidences</h2>

            <p>
              Je crée du contenu sous trois formats : des récits érotiques écrits où je raconte mes expériences
              et fantasmes, des images sensuelles qui capturent l'essence du désir, et des capsules audio où
              ma voix vous murmure mes secrets les plus intimes.
            </p>

            <p>
              Certaines confidences sont offertes à tous, d'autres sont réservées à mes abonnés les plus fidèles
              qui souhaitent découvrir mes secrets les plus profonds et mes moments les plus intenses.
            </p>

            <h2 className="text-h2 text-foreground mt-8">Rejoignez mon intimité</h2>

            <p>
              Que vous soyez ici par curiosité ou pour vivre pleinement cette expérience sensuelle, je suis
              heureuse de vous accueillir. Explorons ensemble les chemins du plaisir et de la sensualité,
              dans un espace de confiance et de désir partagé.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
};

export default AboutPage;
