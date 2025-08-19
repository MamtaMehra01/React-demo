import React from 'react'

const EventPropagation = () => {

    const handleGrandPrent = ()=>{
     console.log("grandparent")
    }
     
    const handleParent = ()=>{
        
        console.log("parent")
    }
    
    const handleChild = (e)=>{
        // e.stopPropagation();
        console.log(e)
        console.log("child")
    }


  return (
    <div className='w-full min-h-screen bg-gray-200 text-center'>
        <h2 className='text-2xl m-5'>EVENT PROPAGATION </h2>
        <div className='border p-10 bg-gray-900'onClick={handleGrandPrent}>
            <div className='border p-10 bg-gray-700' onClick={handleParent}>
                
                    <button className='border p-10 bg-white' onClick={handleChild}>Child</button>
        
            </div>
        </div>
     
    </div>
  )
}

export default EventPropagation