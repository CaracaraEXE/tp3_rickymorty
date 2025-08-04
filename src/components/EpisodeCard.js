'use client'

import axios from 'axios'
import React from 'react'
import { useEffect, useCallback, useState } from 'react'

const EpisodeCard = () => {

    const BASE_URL = "https://rickandmortyapi.com/api"
    const [episode, setEpisode] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const getEpisode = useCallback(async () => {
      try{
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
    {!loading &&
      <p>{episode.name}</p>
    }
    {loading && <p>SUCKEEEEEEEEEER</p>}
    </>
  )
}

export default EpisodeCard