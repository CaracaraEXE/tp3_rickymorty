import Image from "next/image"
import Link from "next/link"

const CharacterCard = ({character}) => {

  return (
    <article className="chara_card col-span-3 shadow-2xs px-5 py-3 flex flex-col justify-center bg-lime-200 border-lime-200 hover:bg-green-700 hover:text-white hover:border-lime-100 border-2 items-center rounded-3xl">
        <Link href={`character/${character.id}`}>
          <h2 className="mb-2 text-center leading-6 min-w-[8em]">{character.name}</h2>
          <div>
              <Image
                  src={character.image}
                  alt={character.name}
                  width={150}
                  height={150}
                  className="m-auto rounded-3xl"
              ></Image>
          </div>
        </Link>
    </article>
  )
}

export default CharacterCard