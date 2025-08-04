"use dom"

import "./styles/global.css";

export default function App() {
  return (
     <div className="h-screen w-screen flex flex-col items-center justify-center bg-blue-500">
      <h1 className="text-xl font-bold text-white">
         Welcome to Nativewind!
      </h1>   
      <input type="text" />
      <button className="bg-black text-white w-20 h-10 rounded-full hover:bg-green-500 
         duration-300 cursor-pointer">
         Entrar
      </button>
     </div>
  );
}

// Telef. 9 9857-9084