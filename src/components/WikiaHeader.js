'use client'

import React from 'react'
import Link from 'next/link'
import { useAppContext } from '@/contexts/AppContext'

const WikiaHeader = () => {

  const {favsNum, favorites} = useAppContext();

  return (
    <header className='text-center wikia_header pt-3 flex justify-around items-center'>
      <Link className='text-white bg-lime-600 h-fit p-2.5 rounded-2xl' href={'/profile'}>Your Favs</Link>
      <div>
        <h1 className=' text-blue-500 text-7xl'>Rick And Morty Wiki</h1>
        <p className='text-3xl text-amber-50'>Wubba Lubba Dub Dub!</p>
      </div>
      <Link className='text-white  bg-lime-600 h-fit p-2.5 rounded-2xl' href={"/watchlist"}>Episode Watchlist</Link>
    </header>
  )
}

export default WikiaHeader