import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
    addUser as addUserAction,
    editUser as editUserAction,
    deleteUser as deleteUserAction,
} from "./store/reducer/user-store";
import { nanoid } from "@reduxjs/toolkit";

function App() {
    const { handleSubmit, reset, register } = useForm();
    const dispatch = useDispatch();
    const { count, userList } = useSelector((state) => state.userReducer);

    const addUser = (data) => {
        dispatch(addUserAction({ ...data, id: nanoid() }));
        reset();
    };

    const editUser = (data) => {
        dispatch(
            editUserAction({
                id: data.editId,
                userName: data.newUserName,
            })
        );
        reset();
    };

    const deleteUser = (id) => {
        dispatch(deleteUserAction(id));
    };

    return (
        <>
            <h1>{count}</h1>

            <form onSubmit={handleSubmit(addUser)}>
                <input
                    placeholder="username"
                    type="text"
                    {...register("userName")}
                />
                <button type="submit">add</button>
            </form>

            <br />

            <form onSubmit={handleSubmit(editUser)}>
                <input type="text" placeholder="id" {...register("editId")} />

                <input
                    type="text"
                    placeholder="new username"
                    {...register("newUserName")}
                />

                <button type="submit">edit</button>
            </form>

            <hr />

            {userList.map((item) => (
                <div key={item.id} style={{ marginBottom: "10px" }}>
                    <h1>{item.userName}</h1>
                    <h2>{item.id}</h2>
                    <button onClick={() => deleteUser(item.id)}>Delete</button>
                </div>
            ))}
        </>
    );
}

export default App;
