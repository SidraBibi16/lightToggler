import React from "react";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <div className="App">
      <ThemeToggle />
    </div>
  );
}

export default App;















/ // App.jsx
// import { useEffect, useState } from "react";
// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// import "./App.css";
// function App() {
//   const [users, setUsers]=useState([]);
//   useEffect(()=>{
// getData()
//   },[]);
// const getData=async()=>{
// const url= 'https://dummyjson.com/users'
// let response= await fetch(url);
// response= await response.json();
// setUsers(response.users)
// }
// console.log(users);

//   return (
//     <>
//     <h1>fetching data fron dummy api</h1>
//     {
//     users && users.map((user,index)=>{
//  return<div key={index}>
//    <ul className="user-list">
//   <li>firstName</li>
//   <li>lastName</li>
//   <li>maidenName</li>
//   <li>age</li>
//  </ul>
//  <ul className="user-list">
//   <li>{user.firstName} {user.lastName}</li>
//   <li>{user.lastName}</li>
//   <li>{user.maidenName}</li>
//   <li>{user.age}</li>
//  </ul>
//  </div> 
//     })}
//     </>
//     // <BrowserRouter>
//     //   <Routes>
//     //     <Route path="/" element={<Dashboard />}>
//     //       <Route path="profile" element={<Profile />} />
//     //       <Route path="settings" element={<Settings />} />
//     //     </Route>
//     //   </Routes>
//     // </BrowserRouter>
//   );
// }
// export default App;
