import React,{useEffect, useState} from "react";
import Question from "./Question";
import Option from "./Option";
import data from "../data";

function Main(){
    const [soual, setSoual] = useState(data[0]);
    const [index, setIndex] = useState(0);
    const [classes, setClasses] = useState({class0: "",class1:"",class2:""})
    const [score, setScore] = useState(0);
    const [click, setClick] = useState(false)
    const functionThsblna = (numero) => {
        setClick(true);
        if (numero === soual.ijaba){
            setClasses({...classes,[`class${numero}`]:"khadra"})
            setScore(score+1)
        }else {
            setClasses({...classes,[`class${numero}`]:"hamra"})
        }
        setTimeout(() => {
            if (index < data.length - 1) {
            setClick(false)
            setIndex(index + 1)
            setClasses({class0: "",class1:"",class2:""})
        }
        },1000)
        
    }
    useEffect(()=>{
        console.log(score)
    },[score])
    useEffect(() =>{
        setSoual(data[index])
    }
    , [index, click])
        if (click===true && index === data.length - 1 ){
            return (
            <div>
                <h1>{score}</h1>
            </div>
            )
        }else{
            return (
        <div className="main">
            <h1>Quiz Game</h1>
            <Question qst={soual.qst}/>
            <Option func={functionThsblna} opt={soual.opt1} numero={0} lClassCss={classes.class0}/>
            <Option func={functionThsblna} opt={soual.opt2} numero={1} lClassCss={classes.class1}/> 
            <Option func={functionThsblna} opt={soual.opt3} numero={2} lClassCss={classes.class2}/>
        </div> )
        }
        
}

export default Main