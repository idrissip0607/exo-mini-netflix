"use client"
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Welcome() {
  const router = useRouter()

  useEffect(()=> {
    // On vérifie si un utilisateur est déjà connecté via le localStorage
    const user = localStorage.getItem("user")
    
    // Si l'utilisateur est connecté, on le redirige vers le dashboard
    // Sinon, on reste sur la page d'accueil (on supprime la redirection forcée vers "/")
    if(user){
      router.replace("/dashboard")
    }
  },[])

  return (
    <div className="flex flex-col gap-15 pt-15 h-screen items-center justify-center bg-black">
      <div className="text-center max-w-2xl px-4">
        {/* Titre principal avec branding Horror-ci */}
        <h1 className="font-bold text-white text-4xl md:text-5xl mb-6">
          Bienvenue sur <span className="text-red-500">Horror-ci</span>
        </h1>
        <p className="text-gray-300 text-xl font-semibold mb-10">
          Frissons garantis avec les meilleurs films d'horreur
        </p>
      </div>
      <div className="w-full max-w-md px-4">
        {/* Carte de sélection pour l'authentification ou l'accès invité */}
        <div className="card bg-red-950/20 backdrop-blur-md border border-red-900/50 rounded-2xl shadow-2xl overflow-hidden">
          <div className="card-body p-8">
            <div className="flex flex-col gap-4">
              {/* Option Inscription */}
              <Link 
                href={"/signup"} 
                className="btn btn-primary bg-red-600 hover:bg-red-700 border-none text-white font-bold py-3 rounded-lg transition-all duration-300"
              >
                S'inscrire
              </Link>
              
              {/* Option Connexion */}
              <Link 
                href={"/signin"} 
                className="btn btn-outline border-2 border-red-600 text-red-500 hover:bg-red-600 hover:text-white font-bold py-3 rounded-lg transition-all duration-300"
              >
                Se connecter
              </Link>

              {/* Nouveau : Option Accès Invité pour le portfolio */}
              <div className="divider before:bg-gray-700 after:bg-gray-700 text-gray-500 text-sm">OU</div>
              
              <Link 
                href={"/dashboard"} 
                className="text-center text-gray-400 hover:text-white transition-colors duration-300 text-sm font-medium underline underline-offset-4"
              >
                Découvrir en mode invité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
