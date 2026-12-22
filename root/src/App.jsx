import ProductCard from './components/ProductCard'
import products from './assets/data.json'
import './App.css'

function App() {
  return (
    <>
      <main>
        <section> {/* Div para las tarjetas de los productos */} 
          <h1 className='Titulo'>Desserts</h1>
          {products.map((item)=>{
            return(<ProductCard  key={item.name} name={item.name} category={item.category} price={item.price} image={item.image.mobile}/>)
            
          })}
        </section>

        <section> {/* Div para el carrito de compras */} 
          <h2>Your cart (0)</h2>
        </section>
        
      </main>
      <footer>
        Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>. 
        Coded by <a href="#">Nicolas Gonzalez Giraldo</a>.
      </footer>
    </>
  )
}

export default App
