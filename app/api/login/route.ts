import { auth } from "@/firebase/firebase-config";
import axios from "axios";
import {
  sendEmailVerification,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  try {
    const { email, password } = await req.json();

    // Connexion avec Firebase Auth
    const data = await signInWithEmailAndPassword(auth, email, password);

    const user = data?.user;

    // Vérification si l'email a été validé par l'utilisateur
    if (!user?.emailVerified) {
      // Optionnel: renvoyer l'email si non vérifié (peut être spammant, à utiliser avec précaution)
      // sendEmailVerification(user)
      return NextResponse.json({
        message:
          "Compte non valide. verifier l'email de verification qui vous a été envoyé",
      });
    }

    // Récupération du token d'authentification
    const token = await user.getIdToken();

    // Récupération du profil utilisateur depuis la base de données avec le token
    const profil = await axios.get(
      `${process.env.DATABASE_URL}/user-profil/${user?.uid}.json?auth=${token}`,
    );

    // Si le profil n'existe pas (cas où l'inscription a planté avant la DB), on renvoie une erreur
    if (!profil.data) {
      return NextResponse.json({ message: "Profil utilisateur introuvable." });
    }

    return NextResponse.json({ profil: profil?.data });
  } catch (error: any) {
    console.log("Erreur Login:", error);

    // Gestion améliorée des messages d'erreur Firebase
    let message = "Une erreur s'est produite";

    // On vérifie le code d'erreur Firebase (plus fiable que le message)
    if (
      error.code === "auth/invalid-credential" ||
      error.code === "auth/user-not-found" ||
      error.code === "auth/wrong-password"
    ) {
      message = "Identifiant ou mot de passe incorrect";
    } else if (error.code === "auth/too-many-requests") {
      message = "Trop de tentatives échouées. Veuillez réessayer plus tard.";
    }

    return NextResponse.json({ message: message });
  }
};
