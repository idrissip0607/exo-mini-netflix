"use server";
import { auth } from "@/firebase/firebase-config";
import { userType } from "@/types";
import axios from "axios";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";

export const SubmitSignUp = async (formInput: userType) => {
  try {
    // Création de l'utilisateur avec Firebase Auth
    const data = await createUserWithEmailAndPassword(
      auth,
      formInput?.email!,
      formInput?.password!,
    );
    const user = data?.user;

    // Envoi de l'email de vérification
    sendEmailVerification(user);

    // Récupération du token d'authentification pour la requête sécurisée
    const token = await user.getIdToken();

    // Enregistrement des informations de l'utilisateur dans la base de données Realtime Database
    // Note: On ajoute ?auth=${token} pour s'authentifier auprès de la base de données
    const req = await axios.put(
      `${process.env.DATABASE_URL}/user-profil/${user?.uid}.json?auth=${token}`,
      {
         uid: user.uid,
         email: user.email,
         nom: formInput.nom, // On sauvegarde aussi le nom saisi
         createdAt: new Date().toISOString()
      },
    );

    if (req) {
      return `Compte créé avec succès. Un e-mail de vérification a été envoyé à ${formInput?.email}. Veuillez le consulter et confirmer votre adresse.`;
    }
  } catch (error) {
    console.log(error);
    // Gestion basique des erreurs pour le retour client
    throw new Error("Erreur lors de l'inscription");
  }
};
