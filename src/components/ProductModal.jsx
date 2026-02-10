export default function ProductModal({ product, onClose }) {
  if (!product) return null
 
  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>✖</button>
 
        <div className="modal-content">
          <img src={product.thumbnail} alt={product.title} />
          <div>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <h3>${product.price}</h3>
          </div>
        </div>
      </div>
    </div>
  )
}