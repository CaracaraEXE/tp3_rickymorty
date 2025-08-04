'use client'

import axios from 'axios'
import { useCallback, useEffect, useState } from 'react'
import EpisodeCard from './EpisodeCard'
import Link from 'next/link'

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
    <>
    <h2>Episodes</h2>
    <ul className='overflow-y-scroll h-[30em] rounded-3xl episode_list'>
    {episodes.map(episode =>
        <li key={episode.id} className='bg-lime-200 hover:bg-green-700 text-green-800 hover:text-white hover:border-lime-100 border-lime-200 border-2 rounded-3xl'>{episode.id}. 
        <Link href={`episode/${episode.id}`} className='font-bold'>{episode.name}</Link></li>
    )}
    </ul>
    </>
    }
    {loading && <p>Loading...</p>}
    </section>
  )
}

export default EpisodeGrid