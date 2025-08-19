import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../assets/Feature/Counter/CounterSlice';
import apiReducer from '../assets/Feature/Api/apiSlice';
import taskReducer from '../assets/Feature/User/UserSlice.js';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    api: apiReducer,
    task:taskReducer
  },
});
//C:\Users\XBS\Desktop\todo-reactjs\my-todo\src\assets\Feature\User\UserSlice.js