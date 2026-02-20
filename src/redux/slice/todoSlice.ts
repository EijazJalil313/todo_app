import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface TodoItem {
  id: number;
  name: string;
  stock: number;
  unit: string;
}

interface TodoState {
  items: TodoItem[];
}

const initialState: TodoState = {
  items: [
    { id: 1, name: "wheat", stock: 5, unit: "kg" },
    { id: 2, name: "Rice", stock: 15, unit: "kg" },
    { id: 3, name: "Basmati Rice", stock: 25, unit: "kg" },
    { id: 4, name: "Pulse", stock: 50, unit: "kg" },
    { id: 5, name: "Corn", stock: 19, unit: "kg" },
  ],
};

// const todoSlice = createSlice({
//   name: 'todos',
//   initialState,
//   reducers: {
//     addItem: (state, action: PayloadAction<TodoItem>) => {
//       state.items.push(action.payload);
//     },
//     deleteItem: (state, action: PayloadAction<number>) => {
//       state.items = state.items.filter(item => item.id !== action.payload);
//     },
//     updateItem: (state, action: PayloadAction<TodoItem>) => {
//       const index = state.items.findIndex(item => item.id === action.payload.id);
//       if (index !== -1) {
//         state.items[index] = action.payload;
//       }
//     },
//   },
// });

// export const { addItem, deleteItem, updateItem } = todoSlice.actions;
// export default todoSlice.reducer;s

const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers:{
        addItem: (state, action: PayloadAction<TodoItem>) => {
            state.items.push(action.payload);

    },
    deleteItem: (state, action: PayloadAction<number>) => {
        state.items = state.items.filter(item => item.id !== action.payload)
    },
    updateItem: (state, action: PayloadAction<TodoItem>) => {
        const indext = state.items.findIndex(item => item.id === action.payload.id);
        if(indext !== -1){
            state.items[indext] = action.payload;
        }
    },
    }


})


export const {addItem, deleteItem, updateItem} = todoSlice.actions;
export default todoSlice.reducer;
