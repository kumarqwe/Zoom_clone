import './App.css'
import LandingPage from './pages/landing'
import { BrowserRouter, Routes,Route} from  "react-router-dom";
function App() {
  

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="" element={<LandingPage/>}>
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
