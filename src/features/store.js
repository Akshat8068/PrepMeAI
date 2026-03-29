import { configureStore } from "@reduxjs/toolkit";
import auth from "./auth/authSlice"
import questions from "./questions/questionSlice"
const store = configureStore({
    reducer: { auth,questions }
})


export default store