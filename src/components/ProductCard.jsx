// rafc -> para crear el esqueleto del componente

const ProductCard = ({ product, onAdd }) => {
  return (
    <div>
      <h3>{product.name}</h3>
      <p>Precio: $ {product.price}</p>
      <p>Disponible: {product.isAvailable ? "Si" : "No"}</p>
      <button onClick={() => onAdd(product)} disabled={!product.isAvailable}>
        Agregar al carrito
      </button>
    </div>
  );
};

export default ProductCard;
