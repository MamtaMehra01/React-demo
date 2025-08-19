import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { addTask } from '../assets/Feature/User/UserSlice'
import ItemsList from './ItemsList';
import Btntodo from './Btntodo';

const User = () => {
    const [task, setTask] = useState("")
    const [visibleCount, setVisibleCount] = useState(10);
    const dispatch = useDispatch()
    const { items, filter } = useSelector(state => state.task);
    const Filtered = filter === "completed" ? items.filter(task => task.completed) : items;
    console.log(items, "items")

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(addTask(task))
        setTask("");
    }

    return (
        <>
            <div className='w-full min-h-screen bg-gray-200 flex flex-col items-center '>
                <div className='bg-white w-full p-4 pl-[13%] shadow-sm fixed'>
                    <Link className="text-2xl  underline font-bold text-blue-950" to='/user' >Redux Todo</Link>
                    <Link className='font-bold text-2xl text-black ml-[3%] hover:underline' to='/api' >API</Link>
                    <Link className='font-bold text-2xl text-black ml-[3%] hover:underline' to='/myTodo'>Todo</Link>
                </div>
                <div className='w-[1000px] h-full  bg-white shadow-2xl text-center rounded p-4 overflow-auto m-[100px]'>
                    <h2 className='text-4xl font-semibold text-center bg-[#17153d] text-white rounded mb-5 p-4'>REDUX TODO LIST</h2>
                    <form onSubmit={handleSubmit}>
                        <input className='border-2 m-5 p-2 rounded w-[600px]' type="text" placeholder='add Task' value={task} onChange={(e) => setTask(e.target.value)} />
                        <button className='bg-[#17153d] px-4 py-3 hover:bg-black text-white font-semibold rounded' type='submit'>Add</button>
                        <Btntodo />

                    </form>
                    <ul>
                        {Filtered.slice(0, visibleCount).map(item => (
                            <ItemsList key={item.id} id={item.id} task={item} />
                        ))}

                    </ul>
                    {visibleCount < Filtered.length && (
                        <button
                            className='bg-blue-900 px-4 py-2 mt-4 text-white rounded hover:bg-blue-950'
                            onClick={() => setVisibleCount(prev => prev + 10)}
                        >
                            Load More
                        </button>
                    )}
                </div>

            </div>
        </>
    )
}

export default User