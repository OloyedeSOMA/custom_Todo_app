import { NextResponse } from "next/server";

export async function GET(){
    try{
        const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=3");
        const todo = await res.json()
        return NextResponse.json(todo)
    }catch (err) {
        return NextResponse.json({error: "Failed to fetch todos" }, {status: 500})
    }
    
};

export async function POST(req){
    try{
        const body = await req.json();
        const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
            method: "POST",
            headers: {"content-type": "application/json"},
            body: JSON.stringify({...body, userId:1})
        })
        const newTodo = await res.json()
        return NextResponse.json(newTodo)
    }catch (err){
        return NextResponse.json({error: "Failed to create todo" }, {status: 500})
    }
}

