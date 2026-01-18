"use client";
import Toast from "@/components/Toast";
import { SubmitSignUp } from "@/controllers/SubmitSignUp";
import { userType } from "@/types";
import Link from "next/link";
import { useState } from "react";
import { Bounce, toast } from "react-toastify";

function SignUp() {
  const [formInput, setFormInput] = useState<userType>({
    nom: "",
    email: "",
    password: "",
  });

  const [load, setLoad] = useState(false);
  const [message, setMessage] = useState("");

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

      const server = await SubmitSignUp(formInput);

      toast.success(`${server}`, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
      });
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
          <h1 className="text-center font-bold text-2xl">Inscription</h1>
          <label className="label font-bold">nom</label>
          <input
            type="text"
            className="input"
            name="nom"
            onChange={(e) => handleChange(e)}
            placeholder="nom complet"
            required
          />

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
          {message === "une erreur s'est produite" && (
            <p className="text-red-500 my-2">{message}</p>
          )}
          {load ? (
            <button className="btn btn-neutral mt-4" disabled>
              Patientez...
            </button>
          ) : (
            <button className="btn btn-neutral mt-4">s'insrire</button>
          )}
          <div className="flex justify-center items-center">
        <h4 className="">Deja inscrit ? <Link href={"/signin"}> <span className="hover:underline hover:text-blue-600 duration-400">Se connecter</span> </Link></h4>
      </div>
        </fieldset>
        
      </form>
      <Toast />
    </div>
  );
}

export default SignUp;
