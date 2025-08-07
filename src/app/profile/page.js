'use client'

import React from 'react'
import Link from 'next/link';
import Image from 'next/image';
import FavContainer from '@/components/FavContainer';
import { useAppContext } from '@/contexts/AppContext';


const FavPage = () => {

      const {removeFromFaves,favorites,favsNum} = useAppContext();

return(
    <section className='mx-20 flex flex-col justify-center items-center'>
    <Link href={"/"} className='text-white bg-blue-500 h-fit p-2.5 rounded-2xl w-fit my-5'>Return</Link>
                <h2>Your Profile</h2>
                <h3 className='text-blue-500 text-center text-4xl'>Stats</h3>
                <p className='text-blue-500 text-center'>Total Nº of Favoites: <span>{favsNum}</span></p>
                <p className='text-blue-500 text-center'>Characters: {favorites.filter(fav => fav.category === "character").length} Locations: {favorites.filter(fav => fav.category === "location").length} Episodes Watched: {favorites.filter(fav => fav.category === "episode").length}</p>

              <h2>Favorite Characters</h2>
                <FavContainer favorites={favorites.filter(fav => fav.category === "character")}/>

                <h2>Favorite Locations</h2>
                <FavContainer favorites={favorites.filter(fav => fav.category === "location")}/>
                 
    </section>
)
}

export default FavPage