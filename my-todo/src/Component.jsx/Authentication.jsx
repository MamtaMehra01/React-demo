import React from 'react'
import { useAuth0 } from "@auth0/auth0-react";

const Authentication = () => {
const {user,loginWithRedirect} =useAuth0()
console.log("user is ",user);

  return (
    <div className='w-full min-h-screen bg-gray-300 mt-2   text-center pt-28'>
       <button onClick={(e) =>loginWithRedirect()} className='bg-black px-5 py-3 text-white text-2xl '>Click Me</button>
    </div> 
  )
}
export default Authentication;