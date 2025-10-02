import { useState } from "react"

export default function Batsman(){

    const [runs, setRuns]=useState(0)

    const [sixes, setSixes]=useState(0)

    const handleAdd=()=>{
        const updatedRun=runs+1
        setRuns(updatedRun)
    }

    const handleAdd4=()=>{
        const updatedRun=runs+4
        setRuns(updatedRun)
    }

    const handleAdd6=()=>{
        const updatedRun=runs+6
        const countSixes=sixes+1
        setSixes(countSixes)
        setRuns(updatedRun)
    }

    return(
        <div>
            <h3>Player: Bangla Batsman</h3>

            {
                runs > 50 && <p>Your Score 50</p>
            }

            <p>Sixes:{sixes}</p>

            <h1>Scores:{runs}</h1>
            
            <button onClick={handleAdd}>Single</button>
            <button onClick={handleAdd4}>Four</button>
            <button onClick={handleAdd6}>Six</button>
        </div>
    )
}