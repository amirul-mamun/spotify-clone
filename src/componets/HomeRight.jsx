import React from 'react'
import TrendingCard from './TrendingCard'
import PopulerArists from './PopulerArists'
import PoulerAlbum from './PoulerAlbum'

const HomeRight = () => {
  return (
    <div className='bg-neutral-900 h-auto ml-[430px] mt-16  rounded-xl w-[1454px]'>       
        <TrendingCard/>
        <PopulerArists/>
        <PoulerAlbum/>
    </div>
  )
}

export default HomeRight