import LocationCard from '@/components/LocationCard'
import React from 'react'

const LocationPage = ({params}) => {
    const {id} = params;
  return (
    <>
      <LocationCard id={id}/>
    </>
  )
}

export default LocationPage