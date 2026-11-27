import Mobile from "./components/Mobile";
import Watches from "./components/Watches";


import { useState } from "react";
function App(){
  let[student,setStudent]=useState("Nisha");
  let[age,setAge]=useState("10");
  let name="laksha";
  function Change(){
    setStudent("Dinesh");
    setAge("20");
    name="jayashree";
    console.log(name);
  }
  return(
    <>
    <Watches/>
    <Mobile/>
    
    </>
  )
}

export default App;