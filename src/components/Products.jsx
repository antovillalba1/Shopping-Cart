import { allProducts } from "../data/products";
import ProductCard from "./ProductCard";
import { useState } from "react";

const Products = () => {
  const [cart, setCart] = useState([]);
  // añadir un estado para los mensajes
  const [message, setMessage] = useState("");

  // lógica para agregar productos
  const addToCart = (product) => {
    // validamos que no se agregue el mismo producto dos veces
    const exists = cart.find((el) => el.code === product.code);

    if (exists) {
      // añadir un mensaje de "producto ya existente"
      return;
    }

    setCart([...cart, product]);
    // añadir un mensaje de "agregado con éxito"
  };

  // lógica para eliminar un producto de cart
  const removeProduct = (code) => {
    const newCart = cart.filter((item) => item.code !== code);
    // el nuevo array tiene todos los productos que ya tenía menos el que queremos
    // eliminar

    setCart(newCart);
    // añadir un mensaje de "eliminación con éxito"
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
        {
          <ul>
            {/* completar el map y agregar etiqueta <li></li> que incluya nombre y precio
            del producto y el botón de eliminar */}
            {cart.map()}
            <button onClick={() => removeProduct(item.code)}>
              Eliminar producto
            </button>
          </ul>
        }
        <h3>Total:</h3>
        {/* mostrar el monto total, suma de todos los productos en cart */}
        <button>Comprar</button>
        {/* crear la función que limpie el estado de cart y asociarla al botón */}
      </section>
    </div>
  );
};

export default Products;
