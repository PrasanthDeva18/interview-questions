import React, { useState, useCallback,useEffect} from "react"


export default function App(){

    const [timer, setTimer] = useState(0);

    const [isRunning, setIsRunning] =useState(true)

    const handleFnStart = () => {
        setIsRunning(!isRunning)
    }

    useEffect(()=>{
           let interval; 

        if(isRunning) {
              interval = setInterval(() => {
            setTimer(prev => prev + 1)
        },10)
        } else{
            clearInterval(interval)
        }

        return () => clearInterval(interval)
    },[isRunning])

    const handleFnStop = () => {
        setIsRunning(!isRunning)
    }
    
    const handleFnReset = useCallback(() => {
        setTimer(0)
        setIsRunning(false)
    },[])


    return (
        <>
            <p>{timer}</p>
        <button disabled={isRunning} onClick={handleFnStart}>start</button>
            <button disabled={!isRunning} onClick={handleFnStop} >stop</button>
             <button onClick={handleFnReset}>reset</button>
        </>
     
    )
    
}
