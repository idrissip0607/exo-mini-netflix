"use client";
import Toast from "@/components/Toast";
import { userType } from "@/types";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

function SignIn() {
  const [formInput, setFormInput] = useState<userType>({
    email: "",
    password: "",
  });

  const [load, setLoad] = useState(false);
  const [message, setMessage] = useState("");
  const redirect = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const sendServer = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      setLoad(true);
      setMessage("");

     const req = await axios.post("/api/login", {
        email : formInput?.email,
        password : formInput?.password
     })

     const data = req?.data

     if(!data) {
        return setMessage("une erreur s'est produite")
     }

     if(data?.message) {
        return setMessage(data?.message)
     } 

     const profil = data?.profil
     localStorage.setItem("user", JSON.stringify({
      ...profil
     }))

     redirect.push("/dashboard")

    } catch (error) {
      setMessage("une erreur s'est produite");
    } finally {
      setLoad(false);
    }
  };

  return (
    <div className="flex flex-col gap-15 pt-15 justify-center h-screen bg-black items-center">
      <div className="text-center">
        <h1 className="font-bold text-white text-3xl">
          Bienvenue sur <span className="text-red-500">Horror-ci</span>
        </h1>
        <p className="text-gray-400 text-xl font-semibold">Frissons garantis avec les meilleurs films d’horreur</p>
      </div>
      <form onSubmit={(e) => sendServer(e)}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <h1 className="text-center font-bold text-2xl">Connexion</h1>
        
          <label className="label font-bold">email</label>
          <input
            type="email"
            onChange={(e) => handleChange(e)}
            name="email"
            className="input"
            placeholder="email"
            required
          />

          <label className="label font-bold">Password</label>
          <input
            type="password"
            name="password"
            onChange={(e) => handleChange(e)}
            className="input"
            placeholder="Password"
            required
          />
          <div className="text-red-500 font-bold">{message && (
            <p>{message}</p>
          )}</div>
          {load ? (
            <button className="btn btn-neutral mt-4" disabled>
              Patientez...
            </button>
          ) : (
            <button className="btn btn-neutral mt-4">se connecter</button>
          )}
          <div className="flex justify-center items-center">
        <h4 className="">Nouveau ? <Link href={"/signup"}> <span className="hover:underline hover:text-blue-600 duration-400">Créer un compte</span> </Link></h4>
      </div>
        </fieldset>
        
      </form>
      <Toast />
    </div>
  );
}

export default SignIn;
