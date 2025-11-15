import { useMemo, useState } from "react";
import CartFooter from "../CartFooter/CartFooter";
import CartHeader from "../CartHeader/CartHeader";
import Product from "../Product/Product";
import data from "./../../data";

const Cart = () => {
  const [cart, setCart] = useState(data);

  const total = useMemo(() => {
    return {
      price: cart.reduce((sum, p) => sum + p.priceTotal, 0),
      count: cart.reduce((sum, p) => sum + p.count, 0),
    };
  }, [cart]);

  const deleteProduct = (id) => {
    setCart((cart) => cart.filter((product) => product.id !== id));
  };

  const increase = (id) => {
    setCart((cart) =>
      cart.map((product) => {
        if (product.id === id) {
          const newCount = product.count + 1;
          return {
            ...product,
            count: newCount,
            priceTotal: product.price * newCount,
          };
        }
        return product;
      })
    );
  };

  const decrease = (id) => {
    setCart((cart) =>
      cart.map((product) => {
        if (product.id === id) {
          const newCount = product.count > 1 ? product.count - 1 : 1;
          return {
            ...product,
            count: newCount,
            priceTotal: product.price * newCount,
          };
        }
        return product;
      })
    );
  };

  const changeValue = (id, value) => {
    setCart((cart) =>
      cart.map((product) => {
        if (product.id === id) {
          return {
            ...product,
            count: value,
            priceTotal: value * product.price,
          };
        }
        return product;
      })
    );
  };

  return (
    <section className="cart">
      <CartHeader />
      {cart.map((product) => (
        <Product
          product={product}
          key={product.id}
          deleteProduct={deleteProduct}
          increase={increase}
          decrease={decrease}
          changeValue={changeValue}
        />
      ))}
      <CartFooter total={total} />
    </section>
  );
};

export default Cart;
