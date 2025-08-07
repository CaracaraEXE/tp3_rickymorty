import CharacterContainer from '@/components/CharacterContainer'
import Link from 'next/link';
import React from 'react'

const CharacterPage = ({params}) => {
    const {id} = params;
  return (
    <div>
        <CharacterContainer id={id}/>
    </div>
  )
}

export default CharacterPage