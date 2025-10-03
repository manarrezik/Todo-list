import { useState, useEffect } from 'react';
import './App.css';
import { MdDelete, MdDone } from "react-icons/md";

function App() {
  const [isCompleted, setIsCompleted] = useState(false);
  const [allTodos, setAllTodos] = useState([]);
  const [newtitle, setNewTitle] = useState('');
  const [newdescription, setNewDescription] = useState('');
  const [Completedtodos, setCompletedTodos] = useState([]);

  const handleOnClick = () => {
    let newToDoItem = {
      title: newtitle,
      description: newdescription,
      isCompleted: false,
    };

    const updatedTodos = [...allTodos, newToDoItem];
    setAllTodos(updatedTodos);
    setNewTitle('');
    setNewDescription('');
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
  };

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      setAllTodos(JSON.parse(storedTodos));
    }

    const storedCompleted = localStorage.getItem("completedTodos");
    if (storedCompleted) {
      setCompletedTodos(JSON.parse(storedCompleted));
    }
  }, []);

  const handleDeleteTodo = (index) => {
    const updatedTodos = allTodos.filter((_, i) => i !== index);
    setAllTodos(updatedTodos);
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
  };

  const handleComplete = (index) => {
    let now = new Date();
    let completedOn = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()} ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;

    
    let completedTodo = { ...allTodos[index], isCompleted: true, completedOn };

    const updatedTodos = allTodos.filter((_, i) => i !== index);
    setAllTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));

    const updatedCompletedArr = [...Completedtodos, completedTodo];
    setCompletedTodos(updatedCompletedArr);
    localStorage.setItem("completedTodos", JSON.stringify(updatedCompletedArr));
  };

  return (
    <div className="App">
      <h1>My Todo App</h1>
      <div className='todo-wrapper'>
        <div className='todo-input'>
          <div className='to-do-input-item'>
            <label>Title</label>
            <input 
              type="text" 
              value={newtitle} 
              onChange={(e) => setNewTitle(e.target.value)} 
              placeholder='What the task name is?' 
            />
          </div>
          <div className='to-do-input-item'>
            <label>Description</label>
            <input 
              type="text" 
              value={newdescription} 
              onChange={(e) => setNewDescription(e.target.value)} 
              placeholder='What is the task description?' 
            />
          </div>
          <div className='to-do-input-item'>
            <button type='button' onClick={handleOnClick} className='primary-button'>
              Add Todo
            </button>
          </div>
        </div>

        <div className='btn-area'>
          <button 
            className={`secondary-button ${isCompleted === false && 'active'}`} 
            onClick={() => setIsCompleted(false)}
          >
            To Do
          </button>
          <button 
            className={`secondary-button ${isCompleted === true && 'active'}`} 
            onClick={() => setIsCompleted(true)}
          >
            Done
          </button>
        </div>

        {isCompleted === false && allTodos.map((todo, index) => (
          <div className='todo-list-item' key={index}>
            <div className="text-block">
              <h2>{todo.title}</h2>
              <p>{todo.description}</p>
            </div>
            <div className="icons">
              <MdDelete className='icon-delete' onClick={() => handleDeleteTodo(index)} />
              <MdDone className='icon-done' onClick={() => handleComplete(index)} />
            </div>
          </div>
        ))}

        {isCompleted === true && Completedtodos.map((todo, index) => (
          <div className='todo-list-item' key={index}>
            <div className="text-block">
              <h2>{todo.title}</h2>
              <p>{todo.description}</p>
              <p>Completed On: {todo.completedOn}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
