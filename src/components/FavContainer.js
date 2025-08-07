import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useAppContext } from '@/contexts/AppContext'

const FavContainer = ({favorites}) => {

    return(
    <section className='grid grid-cols-12 gap-1  my-0 h-[20em] overflow-y-scroll rounded-3xl'>
     
              {favorites.map((fave) => 
                <article className="chara_card col-span-3 shadow-2xs px-5 py-3 flex flex-col justify-center bg-lime-200 border-lime-200 hover:bg-green-700 hover:text-white hover:border-lime-100 border-2 items-center rounded-3xl h-fit" key={fave.id}>
                  <h4 className="mb-2 text-center leading-6 min-w-[8em]">{fave.name}</h4>
                  { fave.category === "character" ?
                  <div>
                      <Image
                          src={fave.image}
                          alt={fave.name}
                          width={150}
                          height={150}
                          className="m-auto rounded-3xl"
                      ></Image>
                  </div>
                  :
                  ""
                    }
                  <button onClick={() => removeFromFaves(fave.name, fave.id, fave.image,fave.category)
                  }
                 className="cursor-pointer bg-lime-700 text-white p-1">Remove from favorites</button>
                  <Link href={`character/${fave.id}`}>More</Link>
                    </article>
                
                )}
                </section>
    )
}

export default FavContainer