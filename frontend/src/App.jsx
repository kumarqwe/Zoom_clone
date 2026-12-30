import './App.css'
import LandingPage from './pages/landing'
import Authentication from './pages/authentication';
import { BrowserRouter, Routes,Route} from  "react-router-dom";
import { AuthProvider } from './contexts/AuthContext';
function App() {
  

  return (
    <>
    <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="" element={<LandingPage/>}></Route>
        <Route path="/auth" element={<Authentication/>}>
        </Route>
      
      </Routes>
      </AuthProvider>
    </BrowserRouter>
    </>
  )
}

export default App
