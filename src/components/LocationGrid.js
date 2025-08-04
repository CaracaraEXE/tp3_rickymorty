'use client'

import React from 'react'
import axios from 'axios'
import {useState, useEffect, useCallback} from 'react'
import LocationCard from './LocationCard'
import Link from 'next/link'

const LocationGrid = () => {

  const BASE_URL = "https://rickandmortyapi.com/api";

  const [locations,setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const getLocations = useCallback(async () => {
    try{
      const response = await axios.get(`${BASE_URL}/location`);
      setLocations(response.data.results);
      setLoading(false);
    }catch(error){
      setError(true);
    }
  }, []);

  useEffect(() => {
    getLocations();
  }, [getLocations])

  return (
    <div>
    {!loading &&
    <>
    <h2>Locations</h2>
    <ul className='h-[30em] overflow-y-scroll rounded-3xl'>
      {locations.map(location =>
        <li key={location.id} className='text-center text-[0.95em] bg-lime-200 hover:bg-green-700 hover:text-white hover:border-lime-100 border-lime-200 border-2  rounded-3xl'>
          <Link href={`location/${location.id}`}>
            {location.name}
          </Link>
          </li>
      )}
    </ul>

    </>
    }

    {loading && "Loading"}
    </div>
  )
}

export default LocationGrid