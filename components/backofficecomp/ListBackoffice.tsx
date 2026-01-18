"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { movieType } from "@/types";

function ListBackoffice() {
  const [movies, setMovies] = useState<movieType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get("/api/get-film");
        setMovies(response.data.movies || []);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return <div className="text-center py-10">Chargement des films...</div>;
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">Liste des Films</h2>
      {movies.length === 0 ? (
        <div className="text-center py-10">
          <p>Aucun film trouvé.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((movie: any) => (
            <div key={movie.id} className="card shadow-2xl bg-base-100">
              <div className="card-body">
                <div className="">
                  <img
                    src={
                      movie.image ||
                      "https://placehold.co/400x600?text=Image+Non+Disponible"
                    }
                    className="rounded-2xl w-full h-64 object-cover"
                    alt={movie.titre}
                  />
                </div>
                <h2 className="text-2xl font-bold">{movie.titre}</h2>
                <h3 className="text-gray-600 font-bold line-clamp-2">
                  {movie.description}
                </h3>
                <p className="font-semibold text-lg text-gray-400">
                  Sortie le {new Date(movie.date).toLocaleDateString("fr-FR")}
                </p>
                <p className="font-semibold text-lg flex justify-end">
                  {movie.dure} min
                </p>
                <div className="flex justify-around mt-4">
                  <button className="btn btn-primary">Modifier</button>
                  <button className="btn btn-error">Supprimer</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ListBackoffice;
