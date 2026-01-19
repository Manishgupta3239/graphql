import axios from "axios";



const todos = async()=>{
    const data = await axios.get("https://jsonplaceholder.typicode.com/todos");
    console.log("todos")
    return data.data
}

const users = async()=>{
    const data = await axios.get("https://jsonplaceholder.typicode.com/users");
    return data.data
}


export {users , todos}