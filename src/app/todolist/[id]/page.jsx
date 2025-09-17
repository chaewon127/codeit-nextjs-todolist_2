"use client";

import React, { useEffect, useState } from "react";
import Header from "../../../component/Header";
import Footer from "../../../component/Footer";
import Link from "next/link";
import { useParams } from "next/navigation";

const TodoListIdPage = () => {
  const { id } = useParams();
  const [todo, setTodo] = useState("");

  useEffect(() => {
    const fetchTodoItem = async () => {
      const res = await fetch(`http://localhost:4000/todos/${id}`);
      const data = await res.json();
      setTodo(data);
    };

    fetchTodoItem();
  }, [id]);

  return (
    <div key={todo.id}>
      <Header />

      <h1>{todo.title}</h1>
      <Link href="/todolist">TodoList 페이지 바로가기</Link>

      <Footer />
    </div>
  );
};

export default TodoListIdPage;
