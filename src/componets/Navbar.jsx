import React from 'react'

const Navbar = () => {
  return (
        <div className='h-16 w-screen fixed'>
        <div className='h-full w-full bg-black flex justify-between items-center'>
          <div className='px-2 py-1' >
            <img className='h-12 w-12 ' src="https://i.pinimg.com/736x/b3/bf/4e/b3bf4ef8fe652da14d401db14acf4def.jpg" alt="" />
          </div>

          <div className='flex gap-20'>
            <div className=' flex justify-between gap-5 items-center' >
             <div className='p-2.5 bg-zinc-900 rounded-full'>
                <svg className='h-7 w-7' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white">
                 <path fill="none" d="M0 0h24v24H0z"></path><path d="M20 20C20 20.5523 19.5523 21 19 21H5C4.44772 21 4 20.5523 4 20V11L1 11L11.3273 1.6115C11.7087 1.26475 12.2913 1.26475 12.6727 1.6115L23 11L20 11V20ZM11 13V19H13V13H11Z"></path></svg>
             </div>
              <div className='flex justify-between py-1 hover:border-white border-2 bg-zinc-900 items-center  rounded-4xl px-4 gap-2'>
                   <div>
                      <svg className='h-6 w-7' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="gray"><path fill="none" d="M0 0h24v24H0z"></path><path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z"></path></svg>
                   </div>
                   <input type="text" className='py-2 outline-none w-80 text-white ' placeholder='What do you want to play?' />
                   <div className='flex items-center gap-1'>
                     <h2 className='text-zinc-400 text-2xl font-light mb-1' >|</h2>
                     <svg className='h-6 w-8 mt-1' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="gray"><path fill="none" d="M0 0h24v24H0z"></path><path d="M5.76282 17H13.083C13.0284 17.3252 13 17.6593 13 18C13 18.3407 13.0284 18.6748 13.083 19H6.45455L2 22.5V4C2 3.44772 2.44772 3 3 3H21C21.5523 3 22 3.44772 22 4V12.8027C21.3926 12.4513 20.7179 12.2034 20 12.083V5H4V18.3851L5.76282 17ZM23.9497 21.5355L22.4462 20.032C22.7981 19.4365 23 18.7418 23 18C23 15.7909 21.2091 14 19 14C16.7909 14 15 15.7909 15 18C15 20.2091 16.7909 22 19 22C19.7418 22 20.4365 21.7981 21.032 21.4462L22.5355 22.9497L23.9497 21.5355ZM21 18C21 19.1046 20.1046 20 19 20C17.8954 20 17 19.1046 17 18C17 16.8954 17.8954 16 19 16C20.1046 16 21 16.8954 21 18Z"></path></svg>
                   </div>
              </div>
            </div>

            <div className='flex text-zinc-400 px-6 font-medium items-center gap-5'>
                <div className='flex items-center gap-3 text-lg' >
                   <a href="/">Premium</a>
                   <a href="/">Support</a>
                   <a href="/">Download</a>
                </div>
                <h2>|</h2>
                <div className='flex items-center gap-7' >
                  <a className='flex gap-1 items-center' href="/"> <svg className='h-5' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2ZM12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4C7.58 4 4 7.58 4 12C4 16.42 7.58 20 12 20ZM13 12H16L12 16L8 12H11V8H13V12Z"></path></svg>
                       Install App</a>
                  <a href="/">Sign up</a>
                  <button className='bg-white px-7 py-3 rounded-full hover:scale-105 text-black'>Log in</button>
                </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Navbar