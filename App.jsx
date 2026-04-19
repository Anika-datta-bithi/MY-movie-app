
import './App.css'
import Library from './Library/Library'
import MovieGrid from './Movie'
import DramaticNavbar from './Navbar'
import Personfetch from './Personfetch'
import Slider from './Slider'

function App() {
  const books=[
    {id:1,name:"Physics",price:250},
    {id:1,name:"Physics",price:250},
    {id:1,name:"Physics",price:250},
    {id:1,name:"Physics",price:250}
  ]
  return (
     <>
         <div class="lg:w-11/12 mx-auto">
             
         <DramaticNavbar></DramaticNavbar> 
          <Slider></Slider> 
         <MovieGrid></MovieGrid> 
          
         <Personfetch></Personfetch>
        
         </div>
     </>
  )
}

export default App
