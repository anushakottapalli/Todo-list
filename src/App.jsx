import React, { useState } from 'react'
import './App.css'

function App() {

  const [todosArr, settodosArr] = useState([
    "Wake up early at 5:30 AM",
    "Do morning exercise for 30 minutes",
    "Complete MySQL learning tasks",
    "Read a book for 1 hour",
    "Drink enough water throughout the day",
    "Attend React session at 6 PM",
    "Practice coding problems in the evening",
    "Sleep before 11 PM"
  ]);

  const [task, setTask] = useState("");

  // delete todo
  function deleteTodo(index) {

    let newArr = todosArr.filter((item, ind) => {

      if (index === ind) {
        return false;
      }

      return true;

    });

    settodosArr(newArr);

  }

  // add todo
  function addTodo(event) {

    // stops auto refresh
    event.preventDefault();

    let newArr = [...todosArr, task];

    settodosArr(newArr);

    setTask("");

  }

  // get input data
  function getData(event) {

    setTask(event.target.value);

  }

  // edit todo
  function editTodo(ind) {

    let updatedTask = prompt("Edit Todo");

    let newArr = todosArr.map((item, index) => {

      if (ind === index) {
        return updatedTask;
      }

      return item;

    });

    settodosArr(newArr);

  }

  // display todos
  let result = todosArr.map((item, ind) => {

    return (

      <div className='todo' key={ind}>

        <h2>{item}</h2>

        <button
          onClick={() => deleteTodo(ind)}
          className='btn'
        >
          Delete
        </button>

        <button
          onClick={() => editTodo(ind)}
        >
          Edit
        </button>

      </div>

    )

  });

  return (

    <div>

      {/* add form */}

      <form className='form'>

        <input
          type="text"
          onChange={getData}
          value={task}
          placeholder='Enter Todo'
        />

        <button onClick={addTodo}>
          Add
        </button>

      </form>

      {result}

    </div>

  )

}

export default App