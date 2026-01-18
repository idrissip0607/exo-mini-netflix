"use client"
import { movieType } from '@/types'
import axios from 'axios'
import React, { useState } from 'react'

function FormBackoffice() {
    const [message,Setmessage] = useState("")
    const [load,setLoad] = useState(false)
    const [addmovie,setAddmovie] = useState<movieType>({
        titre : "",
        image : "",
        description : "",
        date : new Date(),
        dure : ""
    })

    const handleChange = (e:React.ChangeEvent<HTMLInputElement> |  React.ChangeEvent<HTMLTextAreaElement>) => {
        const {name,value} = e.target
        setAddmovie(prev => ({
            ...prev,
            [name] : value
        })) 
    }

    const sendserver = async (e:React.FormEvent<HTMLFormElement>) =>{
        try {
            Setmessage("")
            setLoad(true)
            e.preventDefault()
            e.currentTarget.reset()
        const req = await axios.post("/api/add-film",addmovie)

        const response = req?.data

        if(response.message){
            Setmessage(response.message)
        }

        } catch (error) {
            Setmessage("une erreur s'est produite")
        } finally {
            setLoad(false)
        }
    }

  return (
    <div>
        <div className="bg-red-500 mb-10 lg:mb-2">
            <h2 className="text-3xl font-bold text-black text-center py-4">
                Ajouté un Nouveau film
            </h2>
        </div>
       <form onSubmit={(e)=> {sendserver(e)}} className='max-w-md lg:mx-auto p-6 bg-white rounded shadow-md mx-4'>
            <div className='mb-4'>
                <label htmlFor="title" className='block text-gray-700 text-sm font-bold mb-2'>Titre</label>
                <input 
                    id="title"
                    name='titre'
                    required
                    onChange={(e)=> {handleChange(e)}}
                    className='input w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
                    type="text" 
                    placeholder="Titre du film"
                />
            </div>
            <div className='mb-4'>
                <label htmlFor="image" className='block text-gray-700 text-sm font-bold mb-2'>Lien de l'image</label>
                <input 
                    id="image"
                    name='image'
                    required
                    onChange={(e)=> {handleChange(e)}}
                    className='input w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
                    type="text" 
                    placeholder="URL de l'image"
                />
            </div>
            <div className='mb-4'>
                <label htmlFor="description" className='block text-gray-700 text-sm font-bold mb-2'>Description</label>
                <textarea 
                    id="description"
                    name='description'
                    required
                    onChange={(e)=> {handleChange(e)}}
                    className='input w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
                    placeholder="Description du film"
                    rows={4}
                />
            </div>
            <div className='mb-4'>
                <label htmlFor="releaseDate" className='block text-gray-700 text-sm font-bold mb-2'>Date de sortie</label>
                <input 
                    id="releaseDate"
                    name='date'
                    required
                    onChange={(e)=> {handleChange(e)}}
                    className='input w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
                    type="date" 
                />
            </div>
            <div className='mb-4'>
                <label htmlFor="duration" className='block text-gray-700 text-sm font-bold mb-2'>Durée (minutes)</label>
                <input 
                    id="duration"
                    name='dure'
                    required
                    onChange={(e)=> {handleChange(e)}}
                    className='input w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
                    type="text" 
                    placeholder="Durée en minutes"
                />
            </div>
            <div>{message && <p>{message}</p>} </div>
            <div className='flex items-center justify-between'>
                {!load ? <button 
                    type="submit"
                    className='bg-red-500 hover:bg-red-700 duration-300 text-black font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
                >
                    Ajouter le film
                </button> : <button 
                    type="submit"
                    disabled
                    className='bg-gray-500 text-black font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
                >
                    Ajout du film
                </button>}
            </div>
        </form>
    </div>
  )
}

export default FormBackoffice
