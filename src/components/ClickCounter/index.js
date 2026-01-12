// Write your code here
import {useState} from 'react'
import './index.css'

const ClickCounter = () => {
  const [count, setCount] = useState(0)
  const onIncrement = () => {
    setCount(prev => prev + 1)
  }

  return (
    <div className="app-Container">
      <h1>
        The button has clicked <span className="count">{count}</span> times
      </h1>
      <p>Click the button to increase the count!</p>
      <button type="button" className="btn" onClick={onIncrement}>
        Click Me!
      </button>
    </div>
  )
}
export default ClickCounter
