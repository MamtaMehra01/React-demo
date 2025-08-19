import { createSlice, nanoid } from "@reduxjs/toolkit";



const userTask = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    filter: 'all'
  },
  reducers: {
    addTask: {
      reducer: (state, action) => {
         if (action.payload.text.trim() !== "") {
            state.items.push(action.payload);
        }
      },
      prepare: (text) => {
        return {
          payload: {
            id: nanoid(),
            text,
            completed: false
          }
        }
      }
    },

    ToggleTask: (state, action) => {
        const task = state.items.find(e => e.id === action.payload)
        if (task) task.completed = !task.completed
      },

      DeleteTask: (state, action) => {
        state.items = state.items.filter(e => e.id !== action.payload);
      },
      SetFilter: (state, action) => {
        state.filter = action.payload
      }
    }
  })


export const { addTask, ToggleTask, DeleteTask, SetFilter } = userTask.actions
export default userTask.reducer;