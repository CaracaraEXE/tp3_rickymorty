'use client'

import axios from 'axios'
import { useCallback, useEffect, useState } from 'react'
import EpisodeCard from './EpisodeCard'

const EpisodeGrid = () => {

    const BASE_URL = "https://rickandmortyapi.com/api";

    const [episodes, setEpisodes] = useState([]);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(true);

    const getEpisodes = useCallback(async() => {
        try{
            const response = await axios.get(`${BASE_URL}/episode`);
            setEpisodes(response.data.results);
            setLoading(false);
        }catch(error){
            setError(true);
        }
    },[]);

    useEffect(() => {
        getEpisodes();
    },[getEpisodes]);

  return (
    <section className='flex-col'>
    {!loading && 
    episodes.map(episode =>
        <EpisodeCard episode={episode} key={episode.id}/>
    )
    }
    {loading && <p>Loading...</p>}
    </section>
  )
}

export default EpisodeGrid