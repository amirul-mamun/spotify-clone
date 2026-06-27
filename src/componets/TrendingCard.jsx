import React from 'react'
import song from "../assets/1.mp3"

const TrendingCard = () => {
  return ( 
        <div className='px-8 py-5'>
            <div className='flex justify-between items-end'>
                <h1 className='text-2xl font-semibold' >Trending songs</h1>
                <h4 className='opacity-80'>Show all</h4>
            </div>
            <div className='py-4 flex gap-5 group'>
                <div className='h-60 w-40 relative'>
                  <img className='rounded-lg' src="https://images.unsplash.com/photo-1780572961019-c6a8b740b749?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8" alt="" />
                  <h2 className='mt-1 text-lg opacity-70'>Billor</h2>
                  <p className='w-[80%] text-sm mt-1 opacity-65'>Aness</p>
                  <audio controls src={song}></audio>
                  <div className='bg-green-600 opacity-0 group-hover:opacity-00 p-1 rounded-full h-9 w-9 flex items-center justify-center absolute top-[50%] left-[73%]'>
                       <svg className='h-7' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="black"><path fill="none" d="M0 0h24v24H0z"></path><path d="M19.376 12.4161L8.77735 19.4818C8.54759 19.635 8.23715 19.5729 8.08397 19.3432C8.02922 19.261 8 19.1645 8 19.0658V4.93433C8 4.65818 8.22386 4.43433 8.5 4.43433C8.59871 4.43433 8.69522 4.46355 8.77735 4.5183L19.376 11.584C19.6057 11.7372 19.6678 12.0477 19.5146 12.2774C19.478 12.3323 19.4309 12.3795 19.376 12.4161Z"></path></svg>
                   
                    </div>
                </div>
            </div>
        </div>
  )
}

export default TrendingCard