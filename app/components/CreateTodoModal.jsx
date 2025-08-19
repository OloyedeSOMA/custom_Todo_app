'use client';
import React from 'react';
import { useState } from 'react';
import { useTodos } from '../hooks/context/TodoProvider';
// import useTodos from '../hooks/useTodos';
// import CustomButton from './CustomButton';
import CustomModal from './CustomModal';

const CreateTodoModal = ({ onClose}) => {
    const [form, setForm] = useState({title:'', completed:false});
    const {createTodo}= useTodos()
    
    const handleTitle=(e)=>{
        setForm((form)=>({...form, title: e.target.value}))
    }
    const handleComplete=(e)=>{
        setForm((form)=>({...form, completed: e.target.checked}))
    }

    const handleSubmit = async (e) =>{
      e.preventDefault();
      await createTodo(form);
      onClose()
    };
  


  return (
    <CustomModal  handleSubmit={handleSubmit} form={form} handleTitle={handleTitle} handleComplete={handleComplete} edit={false} onClose={onClose}/>
  )
}

export default CreateTodoModal