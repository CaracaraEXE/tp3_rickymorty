import EpisodeCard from '@/components/EpisodeCard';
import React from 'react'

const Episodepage = ({params}) => {
    const {id} = params;

  return (
    <EpisodeCard id={id}/>
  )
}

export default Episodepage