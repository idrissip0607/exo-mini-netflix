import axios from "axios";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  try {
    const addmovie = await req.json();
    const response = await axios.post(
      `${process.env.DATABASE_URL}/movie-box.json`,
      addmovie
    );
    const movie = response?.data;
    if (movie) {
      return NextResponse.json(
        { message: "film ajouté avec succès", data: movie },
        { status: 201 }
      );
    }
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "une erreur est survenue" },
      { status: 500 }
    );
  }
};
