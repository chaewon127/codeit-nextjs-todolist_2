import React from "react";
import Header from "../../component/Header";
import Footer from "../../component/Footer";

export const revalidate = 60;

//revalidate: 60 1분마다 데이터 가져오는 함수 getTodo();
const getTodo = async () => {
  const res = await fetch("http://localhost:4000/todos", {
    next: { revalidate: 60 },
  });
  return res.json();
};

const statusPage = async () => {
  const todos = await getTodo();

  //각 목록 개수 계산
  const completedCount = todos.filter((t) => t.isCompleted).length;
  const havetoCount = todos.lenght - completedCount.lenght;

  return (
    <div>
      <Header />

      <div>
        <h1>완료된 목록</h1>
        <p>{completedCount}</p>
      </div>

      <div>
        <h1>해야할 목록</h1>
        <p>{havetoCount}</p>
      </div>

      <Footer />
    </div>
  );
};

export default statusPage;
