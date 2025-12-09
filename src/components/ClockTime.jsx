import { useEffect, useState } from "react";


const ClockTime = () => {
  const [time,setTime]=useState(new Date())
   useEffect(()=>{
     const intervalId = setInterval(()=>{
       setTime(new Date());
     },1000);
     return ()=>{
      clearInterval(intervalId);
      console.log("Canceled clock");
     }
   },[])
  return (
    <div>
      <p  className="lead">This the current time: {time.toLocaleDateString()} - {""}
      {time.toLocaleTimeString()}</p>
    </div>
  )
}

export default ClockTime
