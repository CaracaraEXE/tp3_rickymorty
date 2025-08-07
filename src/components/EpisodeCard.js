'use client'

import { useEffect, useCallback, useState } from 'react'
import axios from 'axios'
import React from 'react'
import Link from 'next/link'
import { useAppContext } from '@/contexts/AppContext'

const EpisodeCard = ({id}) => {

  const {favorites,addToFaves,removeFromFaves} = useAppContext();

    const BASE_URL = "https://rickandmortyapi.com/api"
    const [episode, setEpisode] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const getEpisode = useCallback(async () => {
      try{
        setLoading(true);
        const response = await axios.get(`${BASE_URL}/episode/${id}`);
        setEpisode(response.data);
        setLoading(false);
      }catch(error){
        setError(true);
      }
    }, []);

    useEffect(() => {
      getEpisode();
    },[getEpisode]);

    console.log(episode);

  return (
    <>
    {loading && <p>SUCKEEEEEEEEEER</p>}
    {!loading &&
      <section className='bg-amber-200 m-10 p-15 rounded-3xl w-fit mx-auto'>
        <Link href={"/"}>Go Back!</Link>
        <h1 className='text-5xl'>{episode.name}</h1>
        <h2 className='text-lime-800 text-center'>{episode.episode}</h2>
        <p>Airing Date: <span>{episode.air_date}</span></p>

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
      </section>
    }
    </>
  )
}

export default EpisodeCard