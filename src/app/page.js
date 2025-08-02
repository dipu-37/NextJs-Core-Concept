"use client";
import Counter from "@/components/Counter";
import { useState } from "react";

const HomePage = () => {
  
  return (
    <div>
      <h1 className="text-4xl text-center">Welcome to nextjs Home page</h1>

      <h1>React server component</h1>
      <Counter></Counter>
      
    </div>
  );
};

export default HomePage;
