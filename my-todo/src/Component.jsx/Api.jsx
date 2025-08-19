import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchImages } from '../assets/Feature/Api/apiSlice';
const Api = () => {
  const dispatch = useDispatch();
  const { data, error } = useSelector((state) => state.counter);

  const getData = () => {
    dispatch(fetchImages()); 
  };

  return (
    <div className='w-full min-h-screen bg-black'>
      <div className='w-full bg-white p-5 pl-[8%]'>
        <Link className="text-2xl  underline font-bold" to='/api'>API</Link>
        <Link className="text-2xl ml-[40px] hover:underline font-bold" to='/myTodo'>Todo</Link>
        <Link className='font-bold text-2xl text-black ml-[3%] hover:underline' to='/user' >Redux Todo</Link>
      </div>

      <button className='bg-teal-600 rounded px-4 py-3 text-white font-bold m-[100px]' onClick={getData}>
        GET DATA
      </button>
      {error && <p className='text-red-500 text-2xl pl-[100px]'>{error}</p>}

      <div>
        {data.map((element, index) => (
          <div key={index} className='w-[700px] rounded p-8 m-4 flex gap-[20px] bg-white'>
            <span className='text-2xl font-semibold text-blue-950'>{element.id}</span>
            <img className='w-[200px]' src={element.download_url} alt="" />
            <span className='text-2xl text-blue-950 font-semibold'>{element.author}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Api;
