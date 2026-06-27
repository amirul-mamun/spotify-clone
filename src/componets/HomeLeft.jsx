import React from 'react'

const HomeLeft = () => {
  return (
    <div>
        <div className='h-full w-[420px] mt-16  px-4 bg-neutral-900 rounded-xl fixed'>
          <div className='flex justify-between items-center py-4'>
            <h2 className='text-zinc-300 font-medium' >Your Library</h2>
            <button className='flex items-center gap-2 px-5 rounded-4xl bg-zinc-800' ><h4 className='text-2xl mb-1.5 font-medium'>+</h4> <h4 className='text-sm font-medium'>Create</h4></button>
          </div>
          
          <div className='bg-neutral-800 h-36 w-full px-5 pt-5  rounded-2xl' > 
            <h1 className='font-bold' >Create your first playlist</h1>
            <p className='my-2 text-sm'>It's easy, we'll help you</p>
            <button className='bg-white px-5 py-2 mt-2 rounded-full text-sm font-bold text-black' >Create playlist</button>  
           </div>

          <div className='bg-neutral-800 h-36 w-full px-5 pt-5 mt-5 rounded-2xl' > 
            <h1 className='font-bold' >Let's find some podcasts to follow</h1>
            <p className='my-2 text-sm'>We'll keep you updated on new episodes</p>
            <button className='bg-white px-5 py-2 mt-2 rounded-full text-sm font-bold text-black' >Browse podcasts</button>  
           </div>
          
          <div className='mt-[26vh] w-full ml-2' >
             <div className='w-[80% '>
                <div className='list-none text-[12px] opacity-70 w-full' >
                   <div className='flex gap-3'>
                    <li>Legal</li>
                   <li>Safety&PrivacyCenter</li>
                   <li>Privacy Policy</li>
                   <li>Cookies</li>
                   </div>
                   <div className='flex gap-3 mt-2'>
                    <li>About Ads</li>
                   <li>Accessibillity</li>
                   </div>

                </div>
                <h4 className='text-[13px] mt-2' >Cookies</h4>
             </div>

             <button className='flex items-center gap-1 border-2 border-neutral-500 rounded-full px-3.5 py-1.5 mt-7 ml-1'>
              <svg className='h-5' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM9.71002 19.6674C8.74743 17.6259 8.15732 15.3742 8.02731 13H4.06189C4.458 16.1765 6.71639 18.7747 9.71002 19.6674ZM10.0307 13C10.1811 15.4388 10.8778 17.7297 12 19.752C13.1222 17.7297 13.8189 15.4388 13.9693 13H10.0307ZM19.9381 13H15.9727C15.8427 15.3742 15.2526 17.6259 14.29 19.6674C17.2836 18.7747 19.542 16.1765 19.9381 13ZM4.06189 11H8.02731C8.15732 8.62577 8.74743 6.37407 9.71002 4.33256C6.71639 5.22533 4.458 7.8235 4.06189 11ZM10.0307 11H13.9693C13.8189 8.56122 13.1222 6.27025 12 4.24799C10.8778 6.27025 10.1811 8.56122 10.0307 11ZM14.29 4.33256C15.2526 6.37407 15.8427 8.62577 15.9727 11H19.9381C19.542 7.8235 17.2836 5.22533 14.29 4.33256Z"></path></svg>
              <h3 className='font-medium text-sm'>English</h3>
              </button>
          </div>
        </div>
        
    </div>
  )
}

export default HomeLeft