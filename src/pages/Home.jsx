import React from 'react'
import HomeLeft from '../componets/HomeLeft'
import HomeRight from '../componets/HomeRight'

const Home = () => {
  return (
    <div className='text-white h-auto flex w-screen bg-black px-1'>
        <HomeLeft/>
        <HomeRight/>

    </div>
  )
}

export default Home