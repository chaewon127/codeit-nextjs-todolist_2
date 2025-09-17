import React from "react";

const Todo = ({ todo, onMovePage, onToggle, onDelete }) => {
  return (
    <div key={todo.id}>
      <span className="cursor-pointer" onClick={() => onMovePage(todo.id)}>
        {todo.title}
      </span>
      <button className="border p-2" onClick={() => onToggle(todo)}>
        {todo.isCompleted ? "취소" : "완료"}
      </button>
      <button className="border p-2" onClick={() => onDelete(todo.id)}>
        삭제
      </button>
    </div>
  );
};

export default Todo;
