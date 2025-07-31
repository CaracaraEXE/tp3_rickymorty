import React from 'react'

const LocationCard = ({location}) => {
  return (
    <div className='col-span-4'>
        <h1>{location.name}</h1>
    </div>
  )
}

export default LocationCard