import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SetFilter } from '../assets/Feature/User/UserSlice';

const Btntodo = () => {
    const filter = useSelector(state => state.task.filter);
    const dispatch = useDispatch()
    console.log(filter);

    return (
        <div>
            <button onClick={() => dispatch(SetFilter("all"))} 
             className={`px-4 py-3 m-2 text-white bg-blue-950 rounded font-semibold
              ${filter === "all" ? "active" : ""}`}>
                All
            </button>

            <button onClick={() => dispatch(SetFilter("completed"))} 
            className={`px-4 py-3 m-2 text-white bg-blue-950 rounded font-semibold
             ${filter === "completed" ? "active" : ""}`}>
                Completed
            </button>
        </div>
    );
}

export default Btntodo;
