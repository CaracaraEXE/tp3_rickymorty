'use client'
import axios from 'axios'
import Link from 'next/link'
import React, { useCallback, useState, useEffect } from 'react'


const LocationCard = ({id}) => {

  const BASE_URL = "https://rickandmortyapi.com/api";
  const [location, setLocation] = useState([]);
    const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const getLocation = useCallback(async () => {
    try{
      const response = await axios.get(`${BASE_URL}/location/${id}`);
      setLocation(response.data);
      setLoading(false);
    }catch(error){
      setError(true);
    }
  },[]);

  useEffect(() => {
    getLocation();
  }, [getLocation]);

  console.log(location);

  return (
    <div>
        {!loading && 
        <section className='bg-amber-200 m-10 p-15 rounded-3xl w-fit mx-auto'>
          <Link href={"/"}>Go Back!</Link>
          <h1 className='text-5xl'>{location.name}</h1>
          <p>Type: <span>{location.type}</span></p>
          <p>Dimension: <span>{location.dimension}</span></p>

        </section>

        }
        {loading && <p>SUCKEEEEEEEEEEEEEEEEEEER</p>}    </div>
  )
}

export default LocationCard