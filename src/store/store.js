import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./reducer/user-store";
import { loadState, saveState } from "../storage/storage";

const persistedState = loadState("users");

export const store = configureStore({
    reducer: {
        userReducer,
    },
    preloadedState: persistedState,
});

store.subscribe(() => {
    saveState("users", store.getState());
});
