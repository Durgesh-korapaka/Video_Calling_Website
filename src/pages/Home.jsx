import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
    let navigate = useNavigate()
    let [input, setInput] = useState("")

    function handleJion(){
       navigate(`/room/${input}`)
    }
  return (
    <div id='home'>
      <input type="text" placeholder='Enter Room Id' value={input} onChange={(e) => setInput(e.target.value)}/>
      <button onClick={handleJion}>Join Now</button>
    </div>
  )
}

export default Home
