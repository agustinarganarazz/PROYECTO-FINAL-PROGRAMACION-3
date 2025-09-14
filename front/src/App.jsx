import {BrowserRouter,Routes,Route} from 'react-router-dom'
import './App.css'
import Main from './pages/Main'
import { error404, login, main, mainCrudCategoria, mainCrudProductos, mainCrudUsuarios, registrar } from './routes/myRoutes'
import CrudProductos from './pages/CrudProductos'
import CrudCategoria from './pages/CrudCategoria'
import Login from './pages/Login'
import Registrar from './pages/Registrar'
import CrudUsuarios from './pages/CrudUsuarios'
import Error404 from './components/Error404'
function App() {
 



  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path={main} element={<Main/>}/>
          <Route path={mainCrudProductos} element ={<CrudProductos/>} />
          <Route path={mainCrudCategoria} element ={<CrudCategoria/>}/>
          <Route path={login} element ={<Login/>}/>
          <Route path={registrar} element ={<Registrar/>}/>
          <Route path={mainCrudUsuarios} element= {<CrudUsuarios/>}/>
          <Route path={error404} element={<Error404/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
