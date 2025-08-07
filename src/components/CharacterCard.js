import Image from "next/image"
import Link from "next/link"
import { useAppContext } from "@/contexts/AppContext"

const CharacterCard = ({character}) => {

  const {favorites, addToFaves, removeFromFaves} = useAppContext();

  console.log(favorites);

  return (
    <article className="chara_card col-span-3 shadow-2xs py-3 flex flex-col justify-center bg-lime-200 border-lime-200 hover:bg-green-700 hover:text-white hover:border-lime-100 border-2 items-center rounded-3xl">
          <h2 className="mb-2 text-center leading-6 min-w-[8em]">{character.name}</h2>
          <div>
              <Image
                  src={character.image}
                  alt={character.name}
                  width={100}
                  height={100}
                  className="m-auto rounded-3xl"
              ></Image>
          </div>
          <button 
          
          onClick={() => 
              favorites.find(fave => (fave.name === character.name)) ?
             removeFromFaves(character.name,character.image,character.id,"character")
              :
              addToFaves(character.name,character.image,character.id,"character")}
          
          className='text-white bg-lime-700 h-fit p-2.5 rounded-2xl w-fit my-2 py-1.5 cursor-pointer'>
            {
            favorites.find(fave => (fave.name === character.name)) ?
            "remove from faves"
            :
            "add to faves"
          }
          </button>
          <Link href={`character/${character.id}`} className=" text-blue-800">More Info...</Link>
    </article>
  )
}

export default CharacterCard