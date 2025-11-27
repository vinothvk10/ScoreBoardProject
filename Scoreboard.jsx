import React,{useEffect, useState} from "react";

export default function Scoreboard(){
    const[score,setScore] = useState(0);
     const[wickets,setWickets] = useState(0);
      const[balls,setBall] = useState(0);
       const[overs,setOver] = useState(0);

       const addScore=(runs)=>{
        setScore(score +runs);
        setBall(balls+1);
       }
       useEffect(()=>{
        if(balls>6){
            setBall(0);
            setOver(overs+1);
            console.log("over:"+overs)
        }
       })
       
       const addWicket=()=>{
        setWickets(wickets+1);
        setBall(balls+1);
       }

       useEffect(()=>{  
         if(wickets>10){
             console.log('wicket')
            setWickets(0);
        }
       },[wickets])

 return(
     <div className="Container">
        <div className="header">
             <h1 >Cricket ScoreBoard</h1>
        </div>
     
        <div className="content">
            <h2>Score:{score}</h2>
            <h2>Wickets:{wickets}</h2>
            <h2>Balls:{balls}</h2>
            <h2>Overs:{overs}</h2>
        </div>
    <div className="Total">
        <h1 >Score:{score}/
            <p style={{display:"inline",color:wickets>0?'red':'black'}}>{wickets}</p></h1>
        <p>{balls}/overs:{overs}</p>
    </div>
        <div className="buttons">
            <button onClick={()=>addScore(1)}>1 Run</button>
            <button onClick={()=>addScore(2)}>2 Runs</button>
            <button onClick={()=>addScore(3)}>3 Runs</button>
            <button onClick={()=>addScore(4)}>4 Runs</button>
            <button onClick={()=>addScore(6)}>6 Runs</button>
        </div>
        <div class="footer">
        <button id="wicket" onClick={addWicket}> Wicket</button> 
        </div>
           
    </div>
     
    )
}