import Footer from "../components/Footer"
import Header from "../components/Header"
import MainApp from "../components/MainApp"


const Main = () => {


  const Hola =()=>{
    console.log("hola");
  }
  

  return (
    <>
    <Header/>
    <MainApp Hola={Hola} />
    <Footer/>
    </>
  )
}

export default Main