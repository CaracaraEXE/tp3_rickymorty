import CharacterGrid from "./CharacterGrid.js"
import LocationGrid from "./LocationGrid.js"
import EpisodeGrid from "./EpisodeGrid.js"

const HomeContainer = () => {

  return (
    <div className="flex">

        <CharacterGrid/>
        <LocationGrid/>
        <EpisodeGrid/>
    </div>
  )
}

export default HomeContainer