import './App.css'
import { RouterProvider } from 'react-router-dom'
import Routes from './Routing/Routes'

function App() {
  return (
    <>
      <RouterProvider router={Routes}/>
    </>
  )
}

export default App
