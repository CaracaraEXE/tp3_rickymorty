'use client'

import {useState, useEffect, useCallback} from 'react'
import axios from "axios"
import Link from 'next/link'
import Image from 'next/image'

const CharacterContainer = ({id}) => {
    const BASE_URL = "https://rickandmortyapi.com/api"

    const [character, setCharacter] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    
    const getCharacter = useCallback(async () => {
        try{
            setLoading(true);
            const response = await axios.get(`${BASE_URL}/character/${id}`);
            setCharacter(response.data);
            setLoading(false);
        } catch(error){
            setError(true);
            console.log("You've dissappointed me...")
        }
    },[])

    useEffect(() =>{
        getCharacter()
    },[getCharacter])

  return (
    <>{!loading && 
        <article className='bg-amber-200 m-10 p-15 rounded-3xl w-fit mx-auto flex items-center gap-5'>
        <section>
        <Link href={"/"} className=' bg-lime-600 text-white p-2 px-3 rounded-3xl'>Go Back!</Link>
        <h1 className='text-5xl mt-5'>{character.name}</h1>
        <Image
            src={character.image}
            alt={`Picture of ${character.name}`}
            width={200}
            height={200}
        />
        </section>
        <section>
        <p>Gender <span>{character.gender}</span></p>
        <p>Species <span>{character.species}</span></p>
        {character.type !== ""? <p><span>Type:</span> {character.type}</p> : ""}
        <p>Origin: <span>{character.origin.name}</span></p>
        <p><span>Latest Location: </span> {character.location.name}</p>

        <p><span>Number of appearances: </span>{character.episode.length}</p>
                <button className='bg-lime-600 text-white p-3 rounded-2xl mt-5'>Add to Watchlist</button>
        </section>
          </article>
    }</>
  )
}

export default CharacterContainer