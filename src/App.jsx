import './App.css'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import About from './Pages/About';
import Product from './Pages/Product';
import Feedback from './Pages/Feedback';
import Footer from './Components/Footer';
import Login from './Pages/Login';

function App() {


  return (
      <Router>
        <Navbar/>
        <Routes>
           <Route path='/' element={<Login/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/Product' element={<Product/>}/>
          <Route path='/feedback' element={<Feedback/>}/>
         
        </Routes>
        <Footer/>
      </Router>
  )
}

export default App
