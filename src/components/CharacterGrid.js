'use client'

import React from 'react'
import axios from 'axios'
import {useState, useEffect, useCallback} from 'react'
import CharacterCard from '@/components/CharacterCard'

const CharacterGrid = () => {

    const BASE_URL = "https://rickandmortyapi.com/api"
      const [characters, setCharacters] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState(false);
  
      const getCharacters = useCallback(async () => {
          try{
              const response = await axios.get(`${BASE_URL}/character`);
              setCharacters(response.data.results);
              setLoading(false);
          } catch(error){
              setError(true);
              console.log("OOPS")
          }
      },[]);
  
       useEffect(() => {
          getCharacters();
      }, [getCharacters]);
  

  return (
    <div>
      <h1>characters</h1>
      {!loading && 
      <section className='grid grid-cols-10 gap-1 max-w-[1200px] mx-auto my-0 px-10'>
      {characters.map((character) => <CharacterCard key={character.id} character={character}/>)}
      </section>
      }
      {loading && <div className='flex justify-center items-center min-h-[300]'> :D</div>}
    </div>
  )
}

export default CharacterGrid