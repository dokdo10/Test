import { configureStore } from "@reduxjs/toolkit";
import roomListReducer from './roomListSlice';

export const store = configureStore({
    reducer:{
        roomList: roomListReducer
    }
});