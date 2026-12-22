import './ProductCard.css'

function ProductCard(props){
    return(
        <article className='productCard'>
            <div className='imgDiv'>{/* Div para la imagen*/}
                <img src={props.image} alt={props.name} className='productImg'/>
                <button className='addToCartBtn' onClick={props.onAdd}><img src="/assets/images/icon-add-to-cart.svg" alt="" /> Add to Cart</button>
            </div>
            <div className='infoDiv'>{/* Div para la información*/}
                <p className='productCategory'>{props.category}</p>
                <h2 className='productName'>{props.name}</h2>
                <p className='productPrice'>${props.price.toFixed(2)}</p>
            </div>
        </article>
    )
}

export default ProductCard