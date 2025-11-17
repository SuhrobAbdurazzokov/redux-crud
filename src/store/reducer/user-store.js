import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    userList: [],
    count: 0,
};

const user = createSlice({
    name: "userList",
    initialState,
    reducers: {
        addUser: (state, action) => {
            const isExists = state.userList.find(
                (item) => item.userName === action.payload.userName
            );

            if (!isExists) {
                return {
                    ...state,
                    count: state.count + 1,
                    userList: [...state.userList, action.payload],
                };
            }

            return state;
        },

        editUser: (state, action) => {
            const { id, userName } = action.payload;

            const index = state.userList.findIndex((u) => u.id === id);

            if (index !== -1) {
                state.userList[index].userName = userName;
            }
        },

        deleteUser: (state, action) => {
            const id = action.payload;

            const isExists = state.userList.some((u) => u.id === id);

            if (isExists) {
                state.userList = state.userList.filter((u) => u.id !== id);
                state.count -= 1;
            }
        },
    },
});

export default user.reducer;

export const { addUser, editUser, deleteUser } = user.actions;
