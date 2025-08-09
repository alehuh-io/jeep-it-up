// App.js
import React, { useState, useEffect, useRef } from "react";
import "./App.css";



export default function App() {

  const handleMinimize = () => window.electronAPI.minimize();
  const handleClose = () => window.electronAPI.close();

  // Todo state: list of { text, checked } objects
  const [todoInput, setTodoInput] = useState("");
  const [todos, setTodos] = useState([]);

  // Timer state
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const timerRef = useRef(null);

  // Pomodoro
  const [promptText, setPromptText] = useState("sakay na!");
  const [kapitIndex, setKapitIndex] = useState(0);
  
  useEffect(() => {
    if (!timerRunning) {
      setPromptText("sakay na!");
      return;
    }
  
    const totalSeconds = minutes * 60 + seconds;
  
    if (totalSeconds <= 3) {
      setPromptText("bayad po!");
      return;
    }
  
    const kapitPhrases = ["kapit lang.", "kapit lang..", "kapit lang..."];
    const interval = setInterval(() => {
      setKapitIndex((prev) => (prev + 1) % kapitPhrases.length);
    }, 1000);
  
    return () => clearInterval(interval);
  }, [timerRunning, minutes, seconds]);
  
  useEffect(() => {
    const totalSeconds = minutes * 60 + seconds;
  
    if (timerRunning && totalSeconds > 3) {
      const kapitPhrases = ["kapit lang.", "kapit lang..", "kapit lang..."];
      setPromptText(kapitPhrases[kapitIndex]);
    }
  }, [kapitIndex, minutes, seconds, timerRunning]);
  
  
  

  // Add new todo item
  function newElement() {
    const trimmed = todoInput.trim();
    if (!trimmed) return;
    setTodos([{ text: trimmed, checked: false }, ...todos]);
    setTodoInput("");
  }

  // Toggle check/uncheck todo
  function toggleCheck(index) {
    const newTodos = [...todos];
    newTodos[index].checked = !newTodos[index].checked;

    // Move checked to end
    if (newTodos[index].checked) {
      const checkedItem = newTodos.splice(index, 1)[0];
      newTodos.push(checkedItem);
    }
    setTodos(newTodos);
  }

  // Remove todo item
  function removeTodo(index) {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  }

  // Timer logic (countdown)
  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => {
        setSeconds((prevSeconds) => {
          if (prevSeconds === 0) {
            setMinutes((prevMinutes) => Math.max(prevMinutes - 1, 0));
            return 59;
          } else {
            return prevSeconds - 1;
          }
        });
      }, 1000);
    }
  
    return () => clearInterval(timerRef.current);
  }, [timerRunning]); // ✅ only depends on timerRunning
  
  
  useEffect(() => {
    if (timerRunning && minutes === 0 && seconds === 0) {
      setMinutes(25);
      setSeconds(0);
      setTimerRunning(false);
    }
  }, [minutes, seconds, timerRunning]);
  
  


  // Start timer
  function startTimer() {
    if (minutes === 0 && seconds === 0) return; // prevent starting at 0
    setTimerRunning(true);
  }

  // Pause timer
  function pauseTimer() {
    setTimerRunning(false);
  }

  // Stop timer and reset to default
  function stopTimer() {
    setTimerRunning(false);
    setMinutes(25);
    setSeconds(0);
  }

  // Helpers to increment/decrement time values
  const incrementMinutes = () => {
    setMinutes((prev) => Math.min(prev + 5, 60));
  };
  
  const decrementMinutes = () => {
    setMinutes((prev) => Math.max(prev - 5, 0));
  };
  
  const incrementSeconds = () => {
    setSeconds((prev) => {
      const newSec = prev + 5;
      if (newSec >= 60) {
        setMinutes((m) => Math.min(m + 1, 60));
        return newSec - 60;
      }
      return newSec;
    });
  };
  
  const decrementSeconds = () => {
    setSeconds((prev) => {
      const newSec = prev - 5;
      if (newSec < 0) {
        return 55;
      }
      return newSec;
    });
  };
  
  const getTagalogDay = () => {
    const days = ["Linggo", "Lunes", "Martes", "Miyerkules", "Huwebes", "Biyernes", "Sabado"];
    const today = new Date();
    return days[today.getDay()].toUpperCase();
  };
  

  return (
    <div className="app-window">
      <div className="app-header">
        <span className="title">JEEP IT UP!</span>
        <div className="window-controls">
          <button className="minimize-btn" onClick={handleMinimize}>
            <img src="/icons/18.png" alt="minimize" />
          </button>
          <button className="close-btn" onClick={handleClose}>
            <img src="/icons/17.png" alt="close" />
          </button>
        </div>

      </div>

      <div className="app-content">
        {/* To-Do List */}
        <div className="todo-section">
          {/* Overlay Image */}
          <img src="/icons/22.png" alt="Overlay Frame" className="overlay-image" />

          {/* To-do Container */}
          <div className="todo-container">
            <div className="todo-header">
                <h2 className="day-heading">{getTagalogDay()}</h2>
            </div>
            <div className="input-group">
              <input
                type="text"
                id="myInput"
                placeholder="Anong gagawin mo?"
                value={todoInput}
                onChange={(e) => setTodoInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") newElement();
                }}
              />
              <button className="addBtn" onClick={newElement}>
                +
              </button>
            </div>
            <ul id="todos">
              {todos.map((todo, i) => (
                <li
                  key={i}
                  className="todo-item"
                >
                  <button
                    className={`check ${todo.checked ? "checked" : ""}`}
                    onClick={() => toggleCheck(i)}
                    title="Check/Uncheck"
                  >
                    {todo.checked ? "✓" : ""}
                  </button>
                  <span className={`todo-text ${todo.checked ? "checked" : ""}`}>
                    {todo.text}
                  </span>
                  <button className="close" onClick={() => removeTodo(i)} title="Remove">×</button>
                </li>

              ))}
            </ul>
          </div>
        </div>



        {/* Pomodoro Section */}
        <div className="timer-section">
          <p className="prompt">{promptText}</p>

          <div className="pomodoro-visual">
            {!timerRunning ? (
              <img src="/icons/11.png" alt="Static Pomodoro" />
            ) : minutes === 0 && seconds <= 2 ? (
              <img src="/icons/jeep-end.gif" alt="Final Seconds GIF" />
            ) : (
              <img src="/icons/jeep.gif" alt="Animated Pomodoro" />
            )}
          </div>


          <div className="clouds-visual">
              {!timerRunning ? (
                <img src="/icons/9.png" alt="Static Pomodoro" />
              ) : (
                <img src="/icons/clouds.gif" alt="Animated Pomodoro" />
              )}
          </div>

          <div className="time-setter-wrapper">
            <div className="time-setter">
              
              {/* Minutes Arrows */}
              {!timerRunning && (
                <div className="arrow-block">
                  <div className="arrow-container">
                    <button id="minUp" className="minUp" onClick={incrementMinutes}>▲</button>
                    <button id="minDown" className="minDown" onClick={decrementMinutes}>▼</button>
                  </div>
                </div>
              )}

              {/* Time Display */}
              <div className="time-values">
                <span id="minuteDisplay">{String(minutes).padStart(2, "0")}</span>
                <span className="colon">:</span>
                <span id="secondDisplay">{String(seconds).padStart(2, "0")}</span>
              </div>


              {/* Seconds Arrows */}
              {!timerRunning && (
                <div className="arrow-block">
                  <div className="arrow-container">
                    <button id="secUp" className="secUp" onClick={incrementSeconds}>▲</button>
                    <button id="secDown" className="secDown" onClick={decrementSeconds}>▼</button>
                  </div>
                </div>
              )}

            </div>
          </div>


         
          <div className="bayad-control">
            {!timerRunning && (
              <button className="bayad-btn" onClick={startTimer}>
                <img src="/icons/6.png" alt="close" />
              </button>
            )}
          </div>
          

          
            {timerRunning && (
              <div className="para-baba">
                <button className="para-btn" onClick={pauseTimer}>
                  <img src="/icons/7.png" alt="close" />
                </button>
                <button className="baba-btn" onClick={stopTimer}>
                  <img src="/icons/8.png" alt="close" />
                </button>
             </div>
            )}


        </div>

        
      </div>
    </div>
  );
}
