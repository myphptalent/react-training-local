import { useState, useRef } from "react";


function Stopwatch() {
    const [time, setTime] = useState(0);
    let timeRef = useRef(null);

    function startTimer() {
            if (!timeRef.current) {
                timeRef.current = setInterval ( () => {
                setTime(time => time+1)
            }, 1000);
        }
    }

    function stopTimer() {
        clearInterval(timeRef.current);
        timeRef.current = null;
    }

    function resetTimer() {
        stopTimer();
        setTime(0);
    }

    return (
        <div className="card">
            <h2> Stopwatch(Start, Stop, Reset)</h2>
            <h3> Timer- {time} Seconds </h3>
            <button onClick={startTimer}>Start</button>
            <button onClick={stopTimer}>Stop</button>
            <button onClick={resetTimer}>Reset</button>
        </div>
    );
}

export default Stopwatch;