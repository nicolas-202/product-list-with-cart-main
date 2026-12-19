function ProductCard(){
    return(
        <article>
            <div>{/* Div para la imagen*/}
                <img src="/assets/images/image-baklava-mobile.jpg" alt="Baklava con pistachos" />
                <button>Add to cart</button>
            </div>
            <div>{/* Div para la información*/}
                <p>Baklava</p>
                <h2>Pistachio Baklava</h2>
                <p>$4.00</p>
            </div>
        </article>
    )
}

export default ProductCard