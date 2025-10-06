import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cartable from './Cartable'
import Carcreate from './Carcreate'
import Viewcar from './Viewcar'
import Caredit from './Caredit'
import Loginpage from './Loginpage'
import Page404 from './Page404'
function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Cartable/>}/>
      <Route path='/loginpage' element={<Loginpage/>}/>
      <Route path='/car/create' element={<Carcreate/>}/>
      <Route path='/car/view/:carid' element={<Viewcar/>}/>
      <Route path='/car/edit/:carid' element={<Caredit/>}/>
      <Route path='*' element={<Page404/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
