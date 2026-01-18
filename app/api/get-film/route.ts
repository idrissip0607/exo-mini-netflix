import axios from "axios";
import { NextResponse } from "next/server";
import { movieType } from "@/types";

export const GET = async () => {
  try {
    // Vérification de la configuration de la base de données
    const dbUrl = process.env.DATABASE_URL;
    if (!dbUrl) {
      console.error("DATABASE_URL is not defined in environment variables");
      return NextResponse.json({ error: "Configuration base de données manquante" }, { status: 500 });
    }

    // On s'assure que l'URL ne contient pas de doubles slashs inutiles
    const cleanUrl = dbUrl.endsWith('/') ? `${dbUrl}movie-box.json` : `${dbUrl}/movie-box.json`;

    const response = await axios.get(cleanUrl);

    // Transformation du format Firebase (objet) en tableau (array)
    const movies: any[] = [];
    if (response.data) {
      Object.keys(response.data).forEach((key) => {
        movies.push({
          id: key,
          ...response.data[key],
        });
      });
    }

    return NextResponse.json({ movies }, { status: 200 });
  } catch (error: any) {
    // Logging plus précis pour le débogage serveur
    console.error("Erreur api/get-film:", error.message);
    if (error.response) {
       console.error("Détails réponse erreur:", error.response.status, error.response.data);
    }
    
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la récupération des films" },
      { status: 500 }
    );
  }
};
