import React from 'react';
import { useDispatch } from 'react-redux';
import { DeleteTask, ToggleTask } from '../assets/Feature/User/UserSlice';

const ItemsList = ({  task }) => {
  const dispatch = useDispatch()
  return (
    <div>
      <li className={`p-4 m-3 flex justify-around items-center shadow-md rounded bg-gray-200
         ${task.completed ? "completed" : ""}`}>
        <div
          className={`text-start text-shadow-2xl text-blue-950 font-bold m-5 p-2 rounded w-[500px] 
            ${task.completed ? "line-through" : ""
            }`}
        >
          {task.text}
        </div>
        <div>
          <button  type="button"
            className='border px-3 py-3 bg-blue-950 text-white m-2 rounded font-semibold '
            onClick={() => dispatch(ToggleTask(task.id))}>
            {task.completed ? "Undo" : "Complete"}
          </button>
          <button type="button"
            className='border px-3 py-3 bg-blue-950 text-white m-2 rounded font-semibold'
            onClick={() => dispatch(DeleteTask(task.id))}>
            Delete
          </button>
        </div>
      </li>
    </div>
  );
};

export default ItemsList;
