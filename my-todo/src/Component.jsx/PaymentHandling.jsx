import axios from 'axios'
import React from 'react'
import { Link } from 'react-router-dom'

const PaymentHandling = () => {
  const buyFunction = async () => {
    try {
      const response = await axios.post("http://localhost:3000/PaymentHandling",{
        itemId: 123, amount: 499
      });
      console.log(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className='min-h-screen bg-[#f0f4f8] flex flex-col  items-center'>
      <div className='bg-white w-full p-4 pl-[13%] shadow-sm'>
        <Link className='font-bold text-2xl text-blue-950 underline' to='/PaymentHandling'>Payment Handling</Link>
        <Link className="text-2xl ml-[40px] hover:underline font-bold" to='/myTodo'>Todo</Link>
      </div>
      <div>
        <button className='bg-green-900 text-white font-semibold px-4 py-3 rounded mt-10' onClick={buyFunction}>
          Buy now
        </button>
      </div>
    </div>
  )
}

export default PaymentHandling
