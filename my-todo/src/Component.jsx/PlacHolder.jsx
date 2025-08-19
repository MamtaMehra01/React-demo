import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import img from "../assets/images/images1.jpg"


const PlacHolder = () => {
    const [users, setUsers] = useState([]);
    const [todos, setTodos] = useState([]);
    const [photos, setPhotos] = useState([]);
    const [albums, setAlbums] = useState([]);
    const [comments, setComments] = useState([]);
    const [posts, SetPosts] = useState([]);
    
    const handleData = async () => {
        try {
            const [usersRes, todosRes, photosRes, albumsRes, commentsRes, postsRes] = await Promise.all([
                axios.get("https://jsonplaceholder.typicode.com/users"),
                axios.get("https://jsonplaceholder.typicode.com/todos"),
                axios.get("https://jsonplaceholder.typicode.com/photos"),
                axios.get("https://jsonplaceholder.typicode.com/albums"),
                axios.get("https://jsonplaceholder.typicode.com/comments"),
                axios.get("https://jsonplaceholder.typicode.com/posts")
            ]);

            setUsers(usersRes.data);
            setTodos(todosRes.data);
            setPhotos(photosRes.data);
            setAlbums(albumsRes.data);
            setComments(commentsRes.data)
            SetPosts(postsRes.data)

            console.log(photosRes.data)
            console.log(postsRes.data)



        } catch (error) {
            console.error("Error fetching data:", error);
        }

    };



    return (
        <div className='w-full min-h-screen bg-black'>
            <div className='w-full bg-white p-5 pl-[8%]'>
                <Link className='font-bold text-2xl text-blue-950 underline' to='/Placholder'>PlaceHolder</Link>
                <Link className="text-2xl ml-[40px] hover:underline font-bold" to='/myTodo'>Todo</Link>
            </div>

            <button className='bg-teal-600 rounded px-4 py-3 text-white font-bold m-[100px]' onClick={handleData}>
                GET DATA
            </button>


            <div className='flex justify-between gap-[50px]'>
                <div>
                    <h2 className='text-white text-3xl ml-10'>Users</h2>
                </div>
                <div>
                    {posts.slice(0, 5).map((post, index) => (
                        <div key={index} className='rounded p-8 m-4 flex gap-[20px] bg-white'>
                            <h2 className='font-bold text-2xl text-gray-800'>{post.id}</h2>
                            <img className='w-[100px] h-[100px] bg-cover' src={img} alt="" />

                           <div>
                            <div className=''>
                                <div>
                                     <p className='mb-5 font-semibold text-gray-800 text-2xl'>{post.title}</p></div>
                            </div>
                            {comments.filter(comment => comment.postId === post.id).slice(0, 1).map((comment, index) => {
                                return (
                                    <div key={index}>
                                        <p className='text-xl text-gray-700'>{comment.email}</p>
                                        <p className='text-xl mt-5 text-gray-500'>{comment.body}</p>
                                    </div>
                                );
                            })}
                         </div>   
                        </div>
                    ))}

                </div>
            </div>


            {/* <h2 className='text-white text-3xl ml-10 mt-10'>Todos :-</h2>
            {todos.slice(0, 5).map((todo, index) => (
                <div key={index} className='w-[80%] rounded p-8 m-4 flex gap-[20px] bg-white'>
                    <p className='text-2xl'>{todo.title}</p>
                    <p className='text-xl'>{todo.completed ? "Completed" : " Pending"}</p>
                </div>
            ))} */}


            {/* <h2 className='text-white text-3xl ml-10 mt-10'>Photos :-</h2>
            {photos.slice(0, 5).map((photo, index) => {
                return (
                    <div key={index} className='w-[80%]  rounded p-8 m-4 flex gap-[20px] bg-white'>
                        <img  className='w-[200px] h-[200px]'   src={photo.thumbnailUrl}  alt=""    />
                        <p>{photo.title}</p>
                    </div>
                )
            })} */}

            {/* <h2 className='text-white text-3xl ml-10 mt-10'>Alblums :-</h2>
            {albums.slice(0,5).map((album , index)=>{
               return(
                <div key={index} className='w-[80%] rounded p-8 m-4 flex gap-[20px] bg-white'>
                  <p className='text-2xl'>{album.id}</p>
                  <p className='text-xl'>{album.title}</p>
                </div>
               )
            })} */}


            {/* <h2 className='text-white text-3xl ml-10 mt-10'>Comments :-</h2>
               {comments.slice(0,5).map((comment,index)=>{
                return(
                    <div key={index} className='w-[80%] rounded p-8 m-4 flex gap-[20px] bg-white'>
                        <p className='text-2xl'>{comment.id}</p>
                        <p className='text-xl'>{comment.name}</p>
                        <p className='text-xl'>{comment.email}</p>
                    </div>
                )
               })} */}

            {/* <h2 className='text-white text-3xl ml-10 mt-10'>Posts :-</h2>
               {posts.slice(0,5).map((post,index)=>{
                return(
                    <div key={index} className='w-[80%] rounded p-8 m-4 flex gap-[20px] bg-white'>
                        <p className='text-2xl'>{post.id}</p>
                        <p className='text-xl'>{post.title}</p>
                    </div>
                )
               })} */}
        </div>
    );
};

export default PlacHolder;
