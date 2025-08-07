'use client'

import axios from 'axios'
import { use, useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useAppContext } from '@/contexts/AppContext'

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

    const {favorites, addToFaves, removeFromFaves} = useAppContext();

    const favEps = favorites.filter(fav => fav.category === "episode");
    console.log(favEps);


  return (
    <section className='flex-col'>
    {!loading && 
    <>
    <h2>Episodes</h2>
    <div className='h-[20em] grid grid-cols-12 overflow-y-scroll rounded-3xl mx-10 items-center gap-2.5'>
      {episodes.map(episode =>
        <div key={episode.id} className='text-center bg-lime-200 hover:bg-green-700 hover:text-white hover:border-lime-100 border-lime-200 border-2 rounded-2xl col-span-4 flex items-center flex-col justify-center h-30 py-20 px-5'>
          <Link href={`episode/${episode.id}`} className='text-[1.15em] min-w-60'>
            {episode.name}
          </Link>
          <h3 className='text-blue-800'>{episode.episode}</h3>
          <button
                  onClick={() =>
                    favorites.find((fave) => fave.name === episode.name && fave.category === "episode")
                      ? removeFromFaves(
                          episode.name,
                          episode.image,
                          episode.id,
                          "episode"
                        )
                      : addToFaves(
                          episode.name,
                          episode.image,
                          episode.id,
                          "episode"
                        )
                  }
                  className='text-white bg-lime-700 h-fit p-2.5 rounded-2xl w-fit my-2 py-1.5'
                >
                    {favorites.find((fave) => fave.name === episode.name && fave.category === "episode")?
                    "Remove from WL"
                    : "Add to WL"}
                </button>
          </div>
      )}
    </div>
    </>
    }
    {loading && <p>Loading...</p>}
    </section>
  )
}

export default EpisodeGrid