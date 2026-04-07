import { configureStore, createSlice } from '@reduxjs/toolkit';

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    // Agar local storage me purana data hai toh wo lo, nahi toh khali array []
    list: JSON.parse(localStorage.getItem('myTasks')) || [] 
  },
  reducers: {
    addTask: (state, action) => {
      state.list.push({ id: Date.now(), text: action.payload });
    },
    // NAYA LOGIC: Task delete karne ke liye
    removeTask: (state, action) => {
      // action.payload me task ki 'id' aayegi
      state.list = state.list.filter(task => task.id !== action.payload);
    },
    clearTasks: (state) => {
      state.list = [];
    }
  }
});

// removeTask ko bhi export kar do
export const { addTask, removeTask, clearTasks } = tasksSlice.actions;

export const store = configureStore({
  reducer: {
    tasks: tasksSlice.reducer
  }
});