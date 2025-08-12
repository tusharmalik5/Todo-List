import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editIndex, setEditIndex] = useState(null); 
  const [isEditing, setIsEditing] = useState(false);

  const addTodo = () => {
    if (inputValue.trim() === '') return;

    if (isEditing) {
      // Update todo
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = inputValue;
      setTodos(updatedTodos);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      // Add new todo
      setTodos([...todos, inputValue]);
    }
    setInputValue('');
  };

  const deleteTodo = (indexToDelete) => {
    setTodos(todos.filter((_, index) => index !== indexToDelete));
  };

  const editTodo = (index) => {
    setInputValue(todos[index]);
    setEditIndex(index);
    setIsEditing(true);
  };

  return (
    <div className="app">
      <div className="todo-container">
        <h1>My To-Do List</h1>
        <div className="input-section">
          <input 
            type="text" 
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)} 
            placeholder="Enter a task"
          />
          <button onClick={addTodo}>
            {isEditing ? 'Update' : 'Add'}
          </button>
        </div>
        <ul className="todo-list">
          {todos.map((todo, index) => (
            <li key={index} className="todo-item">
              {todo}
              <div>
                <button 
                  className="edit-btn" 
                  onClick={() => editTodo(index)}
                >
                  Edit
                </button>
                <button 
                  className="delete-btn" 
                  onClick={() => deleteTodo(index)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
