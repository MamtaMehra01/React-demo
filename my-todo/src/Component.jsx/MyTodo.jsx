import React, { Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import EventPropagation from './EventPropagation';
import Authentication from './Authentication';
const Lazzy = React.lazy(() => import('./Lazzy'));

const MyTodo = () => {
    const [task1, setTask1] = useState("");
    const [mainTask, setMainTask] = useState([]);
    const [editIndex, setEditIndex] = useState(null);




    const handleDelete = (indexToDelete) => {
        const updatedTasks = mainTask.filter((_, index) => index !== indexToDelete);
        setMainTask(updatedTasks);
        if (editIndex === indexToDelete) {
            setTask1("");
            setEditIndex(null);
        }
    };

    const handleEdit = (index) => {
        const taskToEdit = mainTask[index];
        setTask1(taskToEdit.task1);
        setEditIndex(index);
    };

    const handlTask = (e) => {
        e.preventDefault();
        if (editIndex !== null) {
            const updatedTasks = [...mainTask];
            updatedTasks[editIndex] = { task1 };
            setMainTask(updatedTasks);
            setEditIndex(null);
        } else {
            setMainTask([...mainTask, { task1 }]);
        }
        setTask1("");

    };

    const renderTask = mainTask.map((item, index) => (
        <div key={index} className="p-4 m-2 flex justify-between items-center shadow-md rounded bg-gray-200">
            <div>
                <p className='text-xl font-semibold text-gray-800'>Task:- {item.task1}</p>

            </div>
            <div>
                <button className='bg-[#17153d] text-white font-semibold px-4 py-3 rounded' onClick={() => handleEdit(index)}>Edit</button>
                <button className='bg-[#17153d] text-white font-semibold px-4 ml-[10px] py-3 rounded' onClick={() => handleDelete(index)}>Delete</button>
            </div>
        </div>
    ));

    return (
        <>
            <div className='min-h-screen bg-[#f0f4f8] flex flex-col justify-center items-center'>
                <div className='bg-white w-full p-4 pl-[13%] shadow-sm'>
                    <Link className='font-bold text-2xl text-blue-950 underline' to='/myTodo'>Todo</Link>
                    <Link className='font-bold text-2xl text-black ml-[3%] hover:underline' to='/api'>API</Link>
                    <Link className='font-bold text-2xl text-black ml-[3%] hover:underline' to='/user'>Redux Todo</Link>
                    <Link className='font-bold text-2xl text-black ml-[3%] hover:underline' to='/Placholder'>PlaceHolder</Link>
                    <Link className='font-bold text-2xl text-black ml-[3%] hover:underline' to="/PaymentHandling">Payment Handling</Link>

                </div>
                <div className='w-[1000px] h-[600px] m-[20px] bg-white shadow-2xl text-center rounded p-4 overflow-auto'>
                    <h2 className='text-4xl font-semibold text-center bg-[#17153d] text-white rounded mb-5 p-4'>MY TODO LIST</h2>
                    <form onSubmit={handlTask}>
                        <input className='border-2 m-5 p-2 rounded w-[600px]' type="text" placeholder='Write task.. ' value={task1} onChange={(e) => setTask1(e.target.value)} />
                        <button className='bg-[#17153d] px-4 py-3 hover:bg-black text-white font-semibold rounded'>
                            {editIndex !== null ? "UPDATE TASK" : "ADD TASK"}
                        </button>
                    </form>
                    <div className='p-8 m-8 bg-white rounded'>
                        {renderTask}
                    </div>
                </div>
            </div>
            <div className='w-full min-h-screen mt-[200px]   text-center'>
                <Suspense fallback={<h1 className='text-4xl'>Wait.......</h1>}>
                    <Lazzy />
                </Suspense>

            </div>
            <EventPropagation />
            <Authentication />
        </>
    );
};

export default MyTodo;
