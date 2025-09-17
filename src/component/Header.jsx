import React from "react";
import Link from "next/link";

const Header = () => {
  return (
    <div className="flex justify-between">
      <Link href="/">Home</Link>
      <nav className="">
        <Link href="/todolist">TODOLIST</Link>
        <Link href="/new-todo">NEW TODO</Link>
        <Link href="/status">Status</Link>
      </nav>
    </div>
  );
};

export default Header;
