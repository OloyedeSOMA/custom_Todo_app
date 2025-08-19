"use client";
import { useState, useEffect } from 'react';
import { useTodos } from './hooks/context/TodoProvider';
// import useTodos from './hooks/useTodos';
import Link from 'next/link';
import Image from 'next/image';
import AddIcon from '@mui/icons-material/Add';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import CreateTodoModal from './components/CreateTodoModal';
import EditTodoModal from './components/EditTodoModal';

export default function Home() {
  
  const [search, setSearch] = useState("");
  const [selectedTodo, setSelectedTodo]= useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const { todos, updateCompleted, deleteTodo, createTodo, editTodo} = useTodos();
  
 

 
  
  const displayedTodos = search
    ? todos.filter(todo =>
        todo.title.toLowerCase().includes(search.toLowerCase())
      )
    : todos;

    


  return (
    <div className="font-sans relative  items-center justify-items-center min-h-screen">
      <main className="w-full  h-100vh" align="center">
        <div className="w-full h-auto flex justify-center " align="center">
          <input type="text" placeholder="search todo" value={search}
        onChange={(e) => setSearch(e.target.value)} className="w-[50%] h-[40px] p-5 mr-5 rounded-xl  border-2 border-outline:none border-[#6C63FF]"/>
          <select className="bg-[#6C63FF] w-[50px] h-[30px] text-white rounded-sm mr-5 ">
            <option>ALL</option>
            <option>COMPLETED</option>
          </select>

          <div className="bg-[#6C63FF] w-[50px] h-[30px] rounded-sm p-1">
            <Image src="/images/darkIcon.png" alt="add icon" width="20" height="10"/>
          </div>
        </div>
       
        
        
        {displayedTodos.length===0?
        (<div className="flex flex-cols justify-center items-center">
          <Image
            src="/images/empty.png"
            alt="add icon"
            width={0}
            height={0}
            sizes="100vw"
            className="w-auto h-auto max-w-[150px]" 
          />
          
        </div>): (displayedTodos.map(todo=>(
          
          <div key={todo.id} className="w-full md:w-[50%] h-auto mt-5 p-3 flex flex-start justify-evenly border-b-2 border-[#6C63FF] items-center justify-self-center" align="center">
            <input type="checkbox" checked={todo.completed} onChange={ async (e) => await updateCompleted(todo.id, e.target.checked)} />
            <h3 className="w-[200px]">{todo.title}</h3>
            {/* this is to get updated data for details page */}
            <Link href={{pathname: `${todo.id}`,query: {id:todo.id, title: todo.title, completed: todo.completed }}}><div className="w-auto p-1  mr-2 md:mr-0 bg-[#6C63FF] rounded-sm text-white cursor-pointer"><VisibilityOutlinedIcon/></div></Link>
            <div className="w-auto p-1 mr-2 md:mr-0 bg-[#6C63FF] rounded-sm text-white cursor-pointer" onClick={() => {
              setSelectedTodo(todo);
              setShowEditModal(true);
            }}><EditOutlinedIcon/></div>
            <div className="w-auto p-1  mr-2 md:mr-0 bg-red-500 rounded-sm text-white cursor-pointer" onClick={ async ()=> await deleteTodo(todo.id)}>  <DeleteOutlinedIcon/></div>
          </div>

          
          
          
        )))} 

      </main>
      {showAddModal && (
        <CreateTodoModal
          onClose={() => setShowAddModal(false)}
          createTodo ={createTodo}
          
        />
      )}
      {showEditModal && (
        <EditTodoModal
          onClose={() => setShowEditModal(false)}
        todo={selectedTodo}
        editTodo ={editTodo}
        // onSave={handleUpdate}
        />
      )}



      
      <div className="bg-[#6C63FF] cursor-pointer flex text-white absolute bottom-20 md:bottom-30 right-30 w-[150px] h-auto rounded-sm p-1" onClick={() => setShowAddModal(true)}>
        <span className='mr-1'>Add New Todo</span>    
        <AddIcon/>
      </div>
    </div>

    
  );
}
