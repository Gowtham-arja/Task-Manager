import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos : [
        {
            text : "abcd",
            id : "gowtham",
            done : false,
        }
    ],
    addTodo : (text) =>  {},
    deleteTodo : (id) => {},
    editTodo : (id,text) => {},
    toggleTodo : (id) => {}
})

export const useTodo = () => {
    return useContext(TodoContext)
}

export const TodoProvider = TodoContext.Provider