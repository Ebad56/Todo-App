// import { useState,useEffect } from "react";
import { useState } from "react";
import "./App.css";
import Navbar from "./Components/Navbar";
import About from "./Components/About";

import Footer from "./Components/Footer";

// import { MdModeEdit } from "react-icons/md";
// import { MdDelete } from "react-icons/md";

// import { v4 as uuidv4 } from 'uuid';
import Contact from "./Components/Contact";


import { createBrowserRouter,RouterProvider} from "react-router-dom";
import Home from "./Components/home";


function App() {

   const router = createBrowserRouter([
     {
      path: "/",  
      element: <> <Navbar/> <Home/> </>,
    },
       {
      path: "/about",  
      element: <> <Navbar/> <About/> </>,
    },
    {
      path: "/contact",  
      element: <> <Navbar/> <Contact/> </>,
    },
  ]);

  // const [todo, setTodo] = useState("")
  // const [todos, setTodos] = useState([])
  // const [showFinished, setshowFinished] = useState(true)
  
  
   

  // const saveTols = (params) =>{
  //   localStorage.setItem("todos", JSON.stringify(todos))
  // }

  // useEffect(() => {
  //   let todostrings = localStorage.getItem("todos")
  //   if(todostrings){
  //   let todos = JSON.parse(localStorage.getItem("todos"))
  //   setTodos(todos)
  //   }
    
  // }, [])
  

  // const toggleFinished = (e) =>{
  //  setshowFinished(!showFinished)
  // }

  // const handle_Edit = (e,id) => {
  //  let t=todos.filter(i=>i.id === id)
  //  setTodo(t[0].todo);

  //   let newTodos = todos.filter(item => {
  //     return item.id !== id
  //   });

  //   setTodos(newTodos)
  //    saveTols()
  // }

  // const handle_Delete = (e, id) => {
  //   let newTodos = todos.filter(item => {
  //     return item.id !== id
  //   });

  //   setTodos(newTodos)
  //    saveTols()
  // }



  // const handle_Add = () => {
  //   setTodos([...todos, { id: uuidv4(), todo, iscompleted: false }])
  //   setTodo("")
  //   console.log(todos);
  //    saveTols()
  // }

  // const handle_change = (e) => {
  //   setTodo(e.target.value)
  // }

  // const handle_checkbox = (e) => {
  //   let id = e.target.name;
  //   let index = todos.findIndex(item => {
  //     return item.id === id;
  //   })
  //   let newTodos = [...todos];
  //   newTodos[index].iscompleted = !newTodos[index].iscompleted;
  //   setTodos(newTodos)
  //    saveTols()
  // }
  return (
    <>
   <RouterProvider router={router} />
 {/* <Navbar /> */}

 {/* <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-rose-200 min-h-[85vh] md:w-1/2">
      <h1 className="font-bold text-center text-3xl">Todo App - Manage your todos at one place</h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Add a Todo</h2>
          <div className="flex">
             <input onChange={handle_change} value={todo} type="text" className=" bg-white rounded-xl w-full px-5 py-1" />
          <button onClick={handle_Add} disabled={todo.length<1} className="bg-[#6FE6FC] hover:bg-[#4ED7F1] disabled:bg-gray-400 mx-2 p-4 py-2 text-sm font-bold text-white rounded-xl  ">
            Save </button>
          </div>
         
        </div>
        <input className="my-4" onChange={toggleFinished} type="checkbox" checked={showFinished} /> 
        <label className ="mx-2" htmlFor="show">Show Finished</label>
        <div className="h-[1px] bg-black opacity-20 w-2/2  mx-auto my-2"></div>
        <h2 className="text-2xl font-bold">Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div>No Todos Display</div>}
          {todos.map(item => {

            return (showFinished || !item.iscompleted) && <div key={item.id} className="todo flex   my-3 justify-between">
              <div className="flex gap-5">
                <input name={item.id} onChange={handle_checkbox} type="checkbox" checked={item.iscompleted} id="" />

                <div className={item.iscompleted ? "line-through" : ""}>{item.todo}</div>
              </div>


              <div className="buttons flex h-full">
                <button onClick={(e)=>{e,handle_Edit(e,item.id)}} className="bg-gray-400 hover:bg-[#09d0f8] p-2 py-1 text-sm font-bold text-white rounded-md mx-1"><MdModeEdit /></button>
                <button onClick={(e) => { handle_Delete(e, item.id)}} className="bg-gray-400 hover:bg-[#09d0f8] p-2 py-1 text-sm font-bold text-white rounded-md mx-1"><MdDelete /></button>
              </div>
            </div>
          })}
        </div>
      </div> */}
 
       

     
      {/* <section className="container mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
      <About />
      <Contact />
    </section> */}

       <Footer/>
    
    </>
  );

}
export default App;


