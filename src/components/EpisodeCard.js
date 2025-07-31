import React from 'react'

const EpisodeCard = ({episode}) => {
  return (
    <div>{episode.id}. {episode.name}</div>
  )
}

export default EpisodeCard