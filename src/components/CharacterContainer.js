'use client'
import {useState, useEffect, useCallback} from 'react'
import axios from "axios"
import CharacterCard from './CharacterCard';
import CharacterCardSingle from './CharacterCardSingle';

const CharacterContainer = ({id}) => {
    const [character, setCharacter] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const BASE_URL = "https://rickandmortyapi.com/api"
    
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
        <CharacterCardSingle character={character}/>
    }</>
  )
}

export default CharacterContainer