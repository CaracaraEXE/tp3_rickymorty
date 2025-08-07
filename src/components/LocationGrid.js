"use client";

import React from "react";
import axios from "axios";
import { useState, useEffect, useCallback } from "react";
import LocationCard from "./LocationCard";
import Link from "next/link";
import { useAppContext } from "@/contexts/AppContext";

const LocationGrid = () => {
  const { favorites, removeFromFaves, addToFaves } = useAppContext();

  const BASE_URL = "https://rickandmortyapi.com/api";

  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const getLocations = useCallback(async () => {
    try {
      const response = await axios.get(`${BASE_URL}/location`);
      setLocations(response.data.results);
      setLoading(false);
    } catch (error) {
      setError(true);
    }
  }, []);

  useEffect(() => {
    getLocations();
  }, [getLocations]);

  return (
    <div>
      {!loading && (
        <>
          <h2>Locations</h2>
          <div className="h-[20em] grid grid-cols-12 overflow-y-scroll rounded-3xl mx-10 items-center gap-2.5">
            {locations.map((location) => (
              <div
                key={location.id}
                className="text-center text-[0.95em] bg-lime-200 hover:bg-green-700 hover:text-white hover:border-lime-100 border-lime-200 border-2 rounded-2xl col-span-4 flex flex-col items-center justify-center h-[4em] py-15"
              >
                <Link
                  href={`location/${location.id}`}
                  className="text-[1.15em]"
                >
                  {location.name}
                </Link>
                <button
                  onClick={() =>
                    favorites.find((fave) => fave.name === location.name && fave.category === "location")?
                      removeFromFaves(
                          location.name,
                          location.image,
                          location.id,
                          "location"
                        )
                      : addToFaves(
                          location.name,
                          location.image,
                          location.id,
                          "location"
                        )
                  }
                  className='text-white bg-lime-700 h-fit p-2.5 rounded-2xl w-fit my-2 py-1.5'
                >
                  {favorites.find((fave) => fave.name === location.name && fave.category === "location")?
                    "remove from faves"
                    : "add to faves"}
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {loading && "Loading"}
    </div>
  );
};

export default LocationGrid;
