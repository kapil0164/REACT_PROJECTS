import {configureStore} from '@reduxjs/toolkit';
import todoReducer from '../features/todo/slice.todo';
export const store = configureStore({
    reducer: todoReducer
});