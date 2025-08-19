"use client"
import React from 'react';
import { createContext, useContext, useState,useEffect } from 'react';

const TodosContext = createContext();

export function TodoProvider ({children}) {
    const [todos, setTodos] = useState([]);
    
    const fetchTodos = async ()=> {
        const res= await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/todos`);
        const data = await res.json();
        console.log(data);
        setTodos(data);
    }
    
    useEffect(()=>{
    fetchTodos();
    }, []);

    //create 
    const createTodo = async (form) => {
        //e.preventDefault();
    
        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/todos`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...form,
              userId:1 
            }),
          }); 
    
    
          if (!res.ok) throw new Error("Failed to create todo");
    
          const newTodo = await res.json();
          
          setTodos((prev) => [newTodo, ...prev]);
        
        } catch (error) {
          console.error("Error creating todo:", error);
        }
    };

    //edit 
    const editTodo = async (id,  form) => {
        
        const updatedTodo = { ...form };
        try{
          await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/todos/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedTodo)
        });

        //if(!res.ok) throw new Error("Failed to update todo");
        //const update = await res.json() realised that res.json will break the app if a new todo is edited because practically, its id is not pushed into the api

        setTodos(prev =>
        prev.map(todo => (todo.id == id ? updatedTodo : todo))
        );

        
        }catch (error){
            console.error("Error updating todo:", error);
            alert("Error updating todo: id not present in api", error)
        };
    };

    const updateCompleted = async (todoId, checked) => {
      const todoToUpdate = todos.find(t => t.id === todoId);
      if (!todoToUpdate) return;

      const updatedTodo = { ...todoToUpdate, completed: checked };
      try{
          // Update API
        await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/todos/${todoId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedTodo)
        });

        //const update = await res.json()  //realised that res.json will break the app if a new todo is edited because practically, its id is not pushed into the api

        // Update UI
        setTodos(prev =>
          prev.map(t => t.id === todoId ? updatedTodo : t)
        );
      }catch (error){
        alert("Error updating todo:", error)
      }
    };

    const deleteTodo = async (id) => {
        alert("confirm delete");
        try{
            await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/todos/${id}`, { method: "DELETE" });
            setTodos(todos.filter(todo => todo.id !== id)); 
        }catch (error){
            console.error("Error updating todo:", error);
        }
    };

    return (
    <TodosContext.Provider value={{todos, fetchTodos, createTodo, editTodo, updateCompleted, deleteTodo}}>
        {children}
    </TodosContext.Provider>
  )
}

export function useTodos (){
    return useContext(TodosContext);
}
