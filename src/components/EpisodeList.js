'use client'

import { useEffect, useCallback, useState} from 'react'
import { useAppContext } from '@/contexts/AppContext'
import axios from 'axios'
import Link from 'next/link'
import Image from 'next/image'

const EpisodeList = () => {

  const [list, setList] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const getList = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://rickandmortyapi.com/api/episode");
      setList(response.data.results);
    } catch(error){
      setError(true);
      alert("No funciono")
    }
  },[]);

  useEffect(() => {
    getList();
  },[getList]);

  const {favorites, removeFromFaves, addToFaves, favsNum} = useAppContext();

  const favEps = favorites.filter(fav => fav.category === "episode");

  return (
    <div className='mx-10 flex flex-col justify-center items-center mb-10'>
    <Link href={"/"} className='text-white bg-blue-500 h-fit p-2.5 rounded-2xl w-fit my-2'>Return</Link>
    <h2>Episode Watchlist</h2>
    <ul className=' w-[50%] mx-auto'>
      {list.map(epi => 
        <li key={epi.id} className='bg-amber-200 flex justify-between px-10'
      
        >
           <span className='text-[1em]'>{epi.id}. {epi.name} <span>({epi.episode})</span></span> 
          {
            favorites.find((fave) => fave.name === epi.name && fave.category === "episode") ?
            <Image
           src={"/assets/check.png"}
           alt={"Watched"}
           height={25}
           width={25}

           onClick={() =>
             removeFromFaves(
                epi.name,
                epi.image,
                epi.id,
                "episode"
              )
                  }
           />
            :
           <Image
           src={"/assets/blankcheck.png"}
           alt={"Watched"}
           height={25}
           width={25}

            onClick={() =>
             addToFaves(
                epi.name,
                epi.image,
                epi.id,
                "episode"
              )
                  }
           />
          }
          </li>
      )}
    </ul>
    </div>
  )
}

export default EpisodeList