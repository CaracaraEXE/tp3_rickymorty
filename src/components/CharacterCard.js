import Image from "next/image"
import Link from "next/link"

const CharacterCard = ({character}) => {

  return (
    <article className="col-span-3 bg-emerald-900 p-5 rounded-3xl text-white">
        <h2 className="text-[1.25em] mb-2">{character.name}</h2>
        <div>
            <Image
                src={character.image}
                alt={character.name}
                width={200}
                height={200}
                className="rounded-t-3xl"
            ></Image>
        </div>
        <p>{character.status}</p>
        <p>{character.origin.name}</p>
        <Link href={`character/${character.id}`} className="bg-orange-400 flex rounded-2xl p-4 justify-center hover:bg-amber-700">View More owo</Link>
    </article>
  )
}

export default CharacterCard