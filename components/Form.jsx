import React, { useState } from 'react'
import { useTodo } from '../contexts/todocontext'

function Form() {
    const [text, setText] = useState("")
    const {addTodo} = useTodo()
    
    const Add = (e) =>{
        if(!text) return

        addTodo({text : text , done : false})
        setText("") 
    }

  return (
        <form onSubmit={Add} className="flex">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add Your Todo Tasks..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0 cursor-pointer">
                Add
            </button>
        </form>
    );
}

export default Form