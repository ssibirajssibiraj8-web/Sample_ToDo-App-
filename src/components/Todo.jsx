import axios from "axios";
import React, { useEffect, useState } from "react";

const Todo = () => {
  const [todo, setTodo] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const fetchTodo = async () => {
    try {
      const res = await axios.get("http://localhost:3333/todo");
      setTodo(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTodo();
  }, []);

  const handlesubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:3333/todo", { title, desc });
    fetchTodo();
    setTitle("");
    setDesc("");
  };

  const handledelete = async (id) => {
    await axios.delete(`http://localhost:3333/todo/${id}`);
    fetchTodo();
  };

  const handleupdate = async (item) => {
    await axios.put(`http://localhost:3333/todo/${item._id}`, {
      complete: !item.complete,
    });
    fetchTodo();
  };

  return (
        
    <div className="todo">
      <div className="part1">
        <form onSubmit={handlesubmit}>
          <h1>Create Todo</h1>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          ></textarea>
          <button>Add</button>
        </form>
      </div>

      <div className="part2">
        <div className="todo-container">
          {todo.map((item) => (
            <div
              className={`item ${item.complete ? "finished" : ""}`}
              key={item._id}
            >
              {item.complete ? (
                <>
                  <h2><strike>{item.title}</strike></h2>
                  <p><strike>{item.desc}</strike></p>
                </>
              ) : (
                <>
                  <h2>{item.title}</h2>
                  <p>{item.desc}</p>
                </>
              )}
            <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
              <div className="action">
                <button onClick={() => handleupdate(item)}>
                  {!item.complete ? (
                    <i className="fa-solid fa-check"></i>
                  ) : (
                    <i className="fa-solid fa-x"></i>
                  )}
                </button>

                <button onClick={() => handledelete(item._id)}>
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Todo;