'use client'
import axios from 'axios'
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
                  <p>{location.name}</p>

        }
        {loading && <p>SUCKEEEEEEEEEEEEEEEEEEER</p>}    </div>
  )
}

export default LocationCard