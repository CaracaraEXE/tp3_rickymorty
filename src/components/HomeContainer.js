import CharacterGrid from "./CharacterGrid.js"
import LocationGrid from "./LocationGrid.js"
import EpisodeGrid from "./EpisodeGrid.js"

const HomeContainer = () => {

  return (
    <div className="flex-col justify-evenly gap-5 px-10 mb-10 mt-5">

        <CharacterGrid/>
        <LocationGrid/>
        <EpisodeGrid/>
    </div>
  )
}

export default HomeContainer