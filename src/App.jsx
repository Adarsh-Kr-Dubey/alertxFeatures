import { useState } from 'react'
import './App.css'
import RealTimeDataDashboard from './Realtimedata2.jsx'
import AlertifyDashboard from './Newalert.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <RealTimeDataDashboard/>
       <AlertifyDashboard/>
    </>
  )
}

export default App
