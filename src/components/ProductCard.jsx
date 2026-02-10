export default function ProductCard({ product, onClick }) {
  return (
    <div className="product-card" >
      <img src={product.thumbnail} alt={product.title} />
      
        <div className="content">
        <h3>{product.title}</h3>
        {/* <p className="desc">{product.description.slice(0, 60)}...</p> */}
 
        <div className="price-row">
          <span className="size">1 x Item</span>
          <span className="price">${product.price}</span>
        </div>
 
        <button className="btn" onClick={() => onClick(product)}>ADD TO CART</button>
      </div>
    </div>
  )
}