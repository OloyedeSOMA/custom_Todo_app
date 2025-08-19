"use client";
import React from 'react'
import { useState, useEffect } from 'react';
import { useTodos } from '../hooks/context/TodoProvider';
// import useTodos from '../hooks/useTodos';
import CustomModal from './CustomModal';
const EditTodoModal = ({onClose, todo}) => {
    const [form, setForm] = useState({ title: "", completed: false, });
    const { editTodo} = useTodos()

    useEffect(() => {
        if (todo) {
        setForm(todo);
        }
    }, [todo]);

    const handleTitle=(e)=>{
        setForm((form)=>({...form, title: e.target.value}))
    }
    const handleComplete=(e)=>{
        setForm((form)=>({...form, completed: e.target.checked}))
    }

    const handleUpdate = async (e) =>{
      e.preventDefault();
      await editTodo(todo.id, form);
      onClose()
      
    }
  
  return (
    <CustomModal  handleSubmit={handleUpdate} form={form} handleTitle={handleTitle} handleComplete={handleComplete} edit={true} onClose={onClose}/>
  )
}

export default EditTodoModal