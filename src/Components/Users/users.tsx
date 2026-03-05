import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchUsers = createAsyncThunk(
    "users/fetchUsers",
    async () => {
        await delay(5000);

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        return response.json();
    }
);

const users = createSlice({
    name: "users",
    initialState: {
        data: [],
        status: "idle"
    },
    reducers: {
        deleteUser: (state, action) => {
            state.data = state.data.filter(
                (user) => user.id !== action.payload
            );
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.data = action.payload;
            })
            .addCase(fetchUsers.rejected, (state) => {
                state.status = "failed";
            });
    },
});

export const { deleteUser } = users.actions;
export default users.reducer;