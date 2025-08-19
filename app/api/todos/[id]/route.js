import { NextResponse } from "next/server";

export async function PUT (req, {params}){
    try{
        const id = params.id;
        const body = await req.json();
        const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`,{
            method: "PUT",
            headers: {"content-type": "application/json"},
            body: JSON.stringify(body)
        });
        const updatedTodo = await res.json();
        return NextResponse.json(updatedTodo);
    }catch (err){
        return NextResponse.json({error: "Failed to create update todo"}, {status: 500})
    }
}

export async function DELETE(req, {params}){
    try{
        const id = params.id;
        const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`,{
            method: "DELETE"
        });
        
        return NextResponse.json({message: "Todo deleted Successfully"})
    }catch (err){
        return NextResponse.json({error: "Failed to delete todo"}, {status: 500})
    }
}