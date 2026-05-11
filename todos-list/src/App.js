import './App.css';
import Header from './MyComponents/Header';
import Todos from './MyComponents/Todos';
import Footer from './MyComponents/Footer';
import AddTodo from './MyComponents/AddTodo';
import React,{useState} from 'react'

function App() {
const onDelete = (todo) => {
  console.log("Deleting todo:", todo);
  setTodos(todos.filter((e)=>{
    return e!==todo;
  }))
};
const addTodo = (title, desc) => {
  console.log("Adding todo:", title, desc);
  
    let sno= todos[todos.length - 1].sno  + 1;
    const myTodo = {
      sno: sno,
    title: title
    , desc: desc
  }
  setTodos([...todos, myTodo]);
console.log(myTodo);
}

 const [todos, setTodos] = useState([{
   sno: 1,
   title: "Go to the market",
   desc: "You need to go to the market to buy food for the day"

  },
  {
   sno: 2,
   title: "Go to the gym",
   desc: "You need to go to the gym to exercise for the day"
  },
   {
   sno: 3,
   title: "Study React",
   desc: "You need to study React to improve your skills"
  }
])
  return (
    <>
   <Header  title="My Todo List" searchBar={false}/>
   <AddTodo addTodo={addTodo}/>
   <Todos todos={todos} onDelete={onDelete}/>
   <Footer/>
   </>
  );
}

export default App;
