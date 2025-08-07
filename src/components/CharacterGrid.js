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
  
useEffect(() => {
const getCharacters = async () => {
  setLoading(true);
    try{
        const response = await axios.get(`${BASE_URL}/character`);
        setCharacters(response.data.results);
        setLoading(false);
    } catch(error){
        setError(true);
        console.log("OOPS")
    }
  }   
  
getCharacters();
}
,[]);  

  return (
    <div>
      <h2>characters</h2>
      {!loading && 
      <section className='grid grid-cols-12 gap-1 mx-auto my-0 h-[20em] overflow-y-scroll rounded-3xl'>
      {characters.map((character) => <CharacterCard key={character.id} character={character}/>)}
      </section>
      }
      {loading && <div className='flex justify-center items-center min-h-[300]'> :D</div>}
    </div>
  )
}

export default CharacterGrid