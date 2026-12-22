import ProductCard from './components/ProductCard'
import Cart from './components/Cart'
import products from './assets/data.json'
import {useState } from 'react'
import './App.css'

function App() {

  const [cart, setCart] = useState([])

  function addToCart(item){

    const existingProduct = cart.find((cartItem) =>{
      return(cartItem.name === item.name)
    })

    if(existingProduct){
      setCart(
        prevCart => prevCart.map((cartItem) => {
          if(cartItem.name === item.name){
            return({
              name:cartItem.name,
              quantity: cartItem.quantity + 1
            })
          }else{
            return(cartItem)
          }
        })
      )  
    }else{
      const nuevoProducto = {
      name: item.name,
      quantity: 1
      }
      setCart(
        prevCart => [...prevCart, nuevoProducto]
      )
    }
  }

  return (
    <>
      <main>
        <section> {/* Div para las tarjetas de los productos */} 
          <h1 className='Titulo'>Desserts</h1>
          {products.map((item)=>{
            return(<ProductCard  key={item.name} name={item.name} category={item.category} price={item.price} image={item.image.mobile} onAdd={() => addToCart(item)}/>)
            
          })}
        </section>

        <Cart items={cart}/>
        
      </main>
      <footer>
        Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>. 
        Coded by <a href="#">Nicolas Gonzalez Giraldo</a>.
      </footer>
    </>
  )
}

export default App
