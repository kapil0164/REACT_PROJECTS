import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{id: 1, text: "Hello"}]
}

export const todoSlice = createSlice({
   name: "todo",
   initialState,
   reducers: {
    addTodo: (state, action) => {
        //add todo
        const todo = {
            id: nanoid(),
            text: action.payload
        }
        state.todos.push(todo)
    },
    removeTodo: (state, action) => {
        // removes todo by id (payload should be id)
        state.todos = state.todos.filter((todo) =>
            todo.id !== action.payload 
        )
    },
    deletezTodo: (state, action) => {
        // alias for removeTodo - removes todo by id (payload should be id)
        state.todos = state.todos.filter((todo) => todo.id !== action.payload)
    },
    updateTodo: (state, action) => {
        // action.payload should be an object: { id, text }
        const { id, text } = action.payload || {}
        const todo = state.todos.find((t) => t.id === id)
        if (todo) {
            todo.text = text
        }
    },
    }
})

export const { addTodo, removeTodo, deletezTodo, updateTodo } = todoSlice.actions
export default todoSlice.reducer