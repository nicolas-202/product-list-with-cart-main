import './Cart.css'
import CartItem from './CartItem'

function Cart(props){
    return(
        <section className='cartDiv'> 
        <h2 className="cartTitle">Your Cart ({props.items.length})</h2>
        {props.items.length === 0 && (
            <div className="cartEmpty">
            <img src="/assets/images/illustration-empty-cart.svg" alt=""/>
            <p className='imgText'>Your added items will appear here</p>
            </div>
        )
        }
        {props.items.length > 0 && (
            <ul className='cartItemsList'>
                {props.items.map((item)=>{
                    return(
                        <CartItem key={item.name} name={item.name} quantity={item.quantity}/>
                    )
                })}
            </ul>
        )}
        </section>
    )
}

export default Cart