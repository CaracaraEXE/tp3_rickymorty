'use client'

import React from 'react'
import axios from 'axios'
import {useState, useEffect, useCallback} from 'react'
import LocationCard from './LocationCard'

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
    <div className=''>
    {!loading &&
    locations.map(location => 
      <LocationCard key={location.id} location={location}/>
    )
    }
    {loading && "Loading"}
    </div>
  )
}

export default LocationGrid