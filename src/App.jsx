
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Rootlayout from './component/layout/Rootlayout'

function App() {


  return (
  <>
  <Routes>
    <Route path='/' element={<Rootlayout/>}>
    

    </Route>
  </Routes>

  </>
  )
}

export default App
