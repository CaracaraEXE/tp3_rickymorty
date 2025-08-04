import React from 'react'

const WikiaHeader = () => {
  return (
    <header className='text-center wikia_header pt-3 flex justify-around items-center'>
      <button className='text-white bg-lime-600 h-fit p-2.5 rounded-2xl'>User Profile</button>
      <div>
        <h1 className=' text-blue-500 text-7xl'>Rick And Morty Wiki</h1>
        <p className='text-3xl text-amber-50'>Wubba Wubba Lubba Dub!</p>
      </div>
      <button className='text-white  bg-lime-600 h-fit p-2.5 rounded-2xl'>Episode Watchlist</button>
    </header>
  )
}

export default WikiaHeader