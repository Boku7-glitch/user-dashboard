import { configureStore } from "@reduxjs/toolkit";
import Users from "../Components/Users/users";

export const store = configureStore({
    reducer: {
        users: Users
    }
});