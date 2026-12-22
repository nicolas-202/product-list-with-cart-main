import './CartItem.css'

function CartItem(props){
    return(
        <li className='cartItem'>
            <div className="cartItemDiv">
                <div className="cartInfoDiv">
                    <p className="cartProductName">{props.name}</p>
                    <div className="quantityInfoDiv">
                        <p className="itemQuantity">{props.quantity}x</p>
                        <p className="itemPrice">$XX</p>  
                        <p className="itemTotalPrice">$XX</p>
                    </div>
                </div>
                <button className='removeBtn'><img src="/assets/images/icon-remove-item.svg" alt="" aria-label={`Eliminar ${props.name}`}/></button>
            </div>
        </li>
    )
}

export default CartItem