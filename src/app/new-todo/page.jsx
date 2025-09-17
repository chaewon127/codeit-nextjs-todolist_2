"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../component/Header";
import Footer from "../../component/Footer";

const NewTodoPage = () => {
  const router = useRouter();
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch(`http://localhost:4000/todos`, {
        method: "POST",
        body: JSON.stringify({
          title,
          isCompleted: false,
          createdAt: new Date().toISOString(),
        }),
      });

      router.push("/todolist");
    } catch (error) {
      console.error("todolist 생성 중 error", error);
    }
  };

  const handleChange = (e) => {
    setTitle(e.target.value);
  };

  return (
    <div>
      <Header />

      <h1>새로운 TODO 추가하기</h1>

      <form onSubmit={handleSubmit}>
        <input className="border" value={title} onChange={handleChange} />
        <button className="border" type="submit">
          추가하기
        </button>
      </form>

      <Footer />
    </div>
  );
};

export default NewTodoPage;
