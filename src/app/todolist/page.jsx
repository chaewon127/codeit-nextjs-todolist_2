"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../component/Header";
import Footer from "../../component/Footer";
import Todo from "../../component/Todo";

const TodoListPage = () => {
  const [todos, setTodos] = useState([]);
  const [sortOption, setSortOption] = useState("default");
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://localhost:4000/todos");
      const data = await res.json();

      setTodos(data);
    };

    fetchData();
  }, []);

  const handleToggleIsCompleted = async (todo) => {
    try {
      await fetch(`http://localhost:4000/todos/${todo.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          isCompleted: !todo.isCompleted,
        }),
      });

      setTodos((prev) => {
        return prev.map((t) => {
          if (t.id === todo.id) {
            return {
              ...t,
              isCompleted: !t.isCompleted,
            };
          } else {
            return t;
          }
        });
      });
    } catch (error) {
      console.error("PATCH ERROR", error);
    }
  };

  const handleDelete = async (todoId) => {
    try {
      await fetch(`http://localhost:4000/todos/${todoId}`, {
        method: "DELETE",
      });

      setTodos((prev) => {
        return prev.filter((t) => {
          return t.id !== todoId;
        });
      });
    } catch (error) {
      console.error("삭제 ERROR", error);
    }
  };

  const handleMovePage = (todoId) => {
    router.push(`/todolist/${todoId}`);
  };

  //검색
  const filteredTodos = todos.filter((t) => {
    return t.title.toLowerCase().includes(search.toLowerCase());
  });

  //정렬
  const sortedTodos = [...filteredTodos].sort((a, b) => {
    if (sortOption === "completed") {
      return a.isCompleted - b.isCompleted;
    }
    if (sortOption === "title") {
      return b.title.localeCompare(a.title);
    }
    if (sortOption === "date") {
      return a.createdAt - b.createdAt;
    }
  });

  return (
    <div>
      <Header />

      <h1>ToDo List</h1>

      <input
        className="border p-2 m-2"
        type="text"
        value={search}
        placeholder="검색어 입력"
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="border p-2 m-2"
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
      >
        <option value="default">기본</option>
        <option value="completed">할일순</option>
        <option value="title">가나다순</option>
        <option value="date">등록일순</option>
      </select>

      {sortedTodos.map((todo) => (
        <Todo
          key={todo.id}
          todo={todo}
          onToggle={handleToggleIsCompleted}
          onDelete={handleDelete}
          onMovePage={handleMovePage}
        />
      ))}

      <Footer />
    </div>
  );
};

export default TodoListPage;
