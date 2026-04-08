import { allProducts } from "../data/products";
import ProductCard from "./ProductCard";
import { useState } from "react";

const product = () => {
  const [cart, setCart] = useState([]);
  // añadir un estado para los mensajes
  const [message, setMessage] = useState("");

  // lógica para agregar productos
  const addToCart = (product) => {
    if (!product.isAvailable) {
      setMessage("Producto no disponible");
      return;
    }
  

    //evitar duplicados
    const exists = cart.find((el) => el.code === product.code);

    if(exists){
      setMessage("El producto ya esta en el carrito");
      return;
    }

    setCart([...cart, product]);
    setMessage("Producto agregado con éxito");
  };

  // lógica para eliminar un producto de cart
  const removeproduct = (code) => {
    const newCart = cart.filter((item) => item.code !== code);
    setCart(newCart);
    setMessage("Producto eliminado");
    // el nuevo array tiene todos los productos que ya tenía menos el que queremos
    // eliminar
  };

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  const handleBuy = () => {
    setCart([]);
    setMessage("Compra realizada");
  };

  return (
    <div>
      <section>
        <h2>Productos</h2>
        {allProducts.map((product) => (
          <ProductCard key={product.code} product={product} onAdd={addToCart} />
        ))}
      </section>

      <section>
        <h2>Carrito</h2>
        <p>{message}</p>
        {
          <ul>
            {cart.map((item) => (
              <li key={item.code}>
                {item.name} - ${item.price}
                <button onClick={() => removeproduct(item.code)}>
                  Eliminar producto
                </button>
                </li>
            ))}
          </ul>
        }
        <h3>Total: ${total}</h3>
    
        <button onClick={handleBuy}>Comprar </button>
      </section>
    </div>
  );
};

export default product;
