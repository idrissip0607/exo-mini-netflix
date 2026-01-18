"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

function DashBoard() {
  // --- ÉTATS ---
  const [movies, setMovies] = useState<any[]>([]); // Films récupérés depuis l'API
  const [loading, setLoading] = useState(true);   // État de chargement
  const [selectedMovie, setSelectedMovie] = useState<any>(null); // Film sélectionné pour la modale
  const [isModalOpen, setIsModalOpen] = useState(false); // État de la modale de détails

  // --- DONNÉES DE DÉMONSTRATION (Pour le Portfolio) ---
  // Ces données assurent que le site a fière allure même si la base de données est vide
  const demoMovies = [
    {
      id: "demo1",
      titre: "Horror-ci : L'Origine",
      image: "/hero.png",
      description: "Découvrez l'exclusivité Horror-ci. Une plongée terrifiante dans les profondeurs de l'inconnu où chaque ombre cache un secret mortel.",
      date: "2026-01-01",
      dure: "125",
      category: "Tendances"
    },
    {
      id: "demo2",
      titre: "It Follows",
      image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1000",
      description: "Après une rencontre sexuelle apparemment innocente, une jeune femme se retrouve hantée par des visions nocturnes.",
      date: "2014-01-01",
      dure: "100",
      category: "Incontournables"
    },
    {
      id: "demo3",
      titre: "Hereditary",
      image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000",
      description: "Une famille en deuil commence à être hantée par des secrets tragiques et troublants.",
      date: "2018-01-01",
      dure: "127",
      category: "Tendances"
    },
    {
      id: "demo4",
      titre: "A Quiet Place",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1000",
      description: "Une famille doit vivre sa vie en silence pour éviter des créatures qui chassent par le son.",
      date: "2018-01-01",
      dure: "90",
      category: "Incontournables"
    },
    {
      id: "demo5",
      titre: "The Witch",
      image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?q=80&w=1000",
      description: "Une famille puritaine des années 1630 est déchirée par les forces de la sorcellerie et de la magie noire.",
      date: "2015-01-01",
      dure: "92",
      category: "Nouveautés"
    },
    {
      id: "demo6",
      titre: "Scream",
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1000",
      description: "Un tueur masqué terrorise une ville en utilisant des films d'horreur comme guide pour ses crimes.",
      date: "1996-01-01",
      dure: "111",
      category: "Nouveautés"
    }
  ];

  // --- EFFETS ---
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        // Tentative de récupération des films réels
        const response = await axios.get("/api/get-film");
        const apiMovies = response.data.movies || [];
        
        // On fusionne les films de l'API avec les films de démo pour un rendu riche
        setMovies([...apiMovies, ...demoMovies]);
      } catch (error) {
        console.error("Erreur récupération films:", error);
        setMovies(demoMovies); // En cas d'erreur, on garde la démo
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // --- ACTIONS ---
  const openModal = (movie: any) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <span className="loading loading-spinner loading-lg text-red-600"></span>
        <span className="ml-4 font-bold tracking-widest uppercase">Initialisation de l'effroi...</span>
      </div>
    );
  }

  // Sélection d'un film pour la section "Hero" (le premier film de démo par défaut)
  const heroMovie = movies[0] || demoMovies[0];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      
      {/* SECTION HERO : Design Immersif style Netflix */}
      <div className="relative h-[80vh] w-full">
        {/* Image de fond avec overlay dégradé */}
        <div className="absolute inset-0">
          <img 
            src={heroMovie.image} 
            alt="Featured" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent"></div>
        </div>

        {/* Contenu de la bannière Hero */}
        <div className="relative h-full container mx-auto px-6 flex flex-col justify-end pb-24 max-w-7xl">
          <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded w-fit mb-4 tracking-tighter shadow-lg">
            CONTENU EXCLUSIF
          </span>
          <h1 className="text-5xl md:text-7xl font-black mb-4 drop-shadow-2xl">
            {heroMovie.titre}
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8 line-clamp-3 drop-shadow-md">
            {heroMovie.description}
          </p>
          <div className="flex gap-4">
            <button className="btn btn-primary bg-white hover:bg-gray-200 text-black border-none px-8 font-bold flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              Lire
            </button>
            <button 
              onClick={() => openModal(heroMovie)}
              className="btn btn-neutral bg-gray-500/30 hover:bg-gray-500/50 text-white border-none px-8 font-bold backdrop-blur-md"
            >
              Plus d'infos
            </button>
          </div>
        </div>
      </div>

      {/* SECTIONS DE FILMS : Organisation par catégories */}
      <div className="container mx-auto px-6 -mt-16 relative z-10 space-y-12 pb-20 max-w-7xl">
        
        {/* Catégorie : Tendances Actuelles */}
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-red-600 rounded-full"></span>
            Tendances Actuelles
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {movies.slice(0, 6).map((movie: any) => (
              <MovieCard key={movie.id} movie={movie} onClick={() => openModal(movie)} />
            ))}
          </div>
        </section>

        {/* Catégorie : Les Incontournables */}
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-red-600 rounded-full"></span>
            Les Incontournables du Genre
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {movies.slice(2, 8).map((movie: any) => (
              <MovieCard key={movie.id + "alt"} movie={movie} onClick={() => openModal(movie)} />
            ))}
          </div>
        </section>
      </div>

      {/* MODALE DE DÉTAILS : Affichage riche */}
      {isModalOpen && selectedMovie && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[100] p-4 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-[#181818] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            
            {/* Bouton de fermeture */}
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 h-10 w-10 bg-black/50 hover:bg-black/80 rounded-full flex items-center justify-center z-50 text-white transition-all"
            >
              ✕
            </button>

            {/* Bannière de la modale */}
            <div className="relative h-64 md:h-96">
              <img src={selectedMovie.image} className="w-full h-full object-cover" alt={selectedMovie.titre} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <h2 className="text-4xl font-black">{selectedMovie.titre}</h2>
              </div>
            </div>

            {/* Détails du film */}
            <div className="p-8">
              <div className="flex items-center gap-4 mb-6 text-sm">
                <span className="text-green-500 font-bold">Recommandé à 98%</span>
                <span className="border border-gray-600 px-2 rounded">{new Date(selectedMovie.date).getFullYear()}</span>
                <span className="border border-gray-600 px-2 rounded">{selectedMovie.dure} min</span>
                <span className="border border-red-600/50 text-red-500 px-2 rounded font-bold text-xs">HD</span>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                {selectedMovie.description}
              </p>
              <div className="flex gap-4">
                <button className="btn btn-primary bg-red-600 hover:bg-red-700 border-none px-10 text-white font-black">
                  Lancer le film
                </button>
                <button className="btn btn-circle btn-outline border-gray-600 text-white hover:bg-gray-800">
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- SOUS-COMPOSANT : CARTE DE FILM ---
// Note : Séparé pour une meilleure lisibilité et gestion des effets de survol
function MovieCard({ movie, onClick }: { movie: any, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="group relative cursor-pointer transform transition-all duration-300 hover:scale-110 active:scale-95 z-0 hover:z-50"
    >
      <div className="aspect-[2/3] overflow-hidden rounded-md bg-gray-900">
        <img 
          src={movie.image} 
          alt={movie.titre} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay progressif au survol */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300"></div>
        <div className="absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <div className="p-2 bg-red-600 w-fit rounded-full mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
           </div>
           <h3 className="text-white text-xs font-bold truncate">{movie.titre}</h3>
        </div>
      </div>
    </div>
  );
}

export default DashBoard;
