import { createContext, useContext } from "react";

export const TodoContext = createContext({
    Todo:[{
        id:1,
        Todomsg:"take bath",
        completed:false
    }],
    addTodo:(Todo)=>{},
    updateTodo:(id,Todo)=>{},
    deleteTodo:(id)=>{},
    statusTodo:(id)=>{}
})

export const TodoProvider = TodoContext.Provider

export default function useTodo(){
    return useContext(TodoContext);
}
