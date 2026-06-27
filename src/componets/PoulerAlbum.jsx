import React from 'react'

const PoulerAlbum = () => {
  return (
        <div className='px-8 py-5'>
            <div className='flex justify-between items-end'>
                <h1 className='text-2xl font-semibold' >Populer albums and singles</h1>
                <h4 className='opacity-80'>Show all</h4>
            </div>
            <div className='py-4 flex gap-5'>
                <div className='h-60 w-40'>
                  <img className='rounded-lg' src="https://images.unsplash.com/photo-1780572961019-c6a8b740b749?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8" alt="" />
                  <h2 className='mt-1 text-lg opacity-70'>Billor</h2>
                  <p className='w-[80%] text-sm mt-1 opacity-65'>Aness</p>
                </div>
            </div>
        </div>
  )
}

export default PoulerAlbum