import Count from "../Count/Count";
import "./Product.scss";
import priceFormatter from "../../utils/priceFormatter";

const Product = ({
  product,
  deleteProduct,
  increase,
  decrease,
  changeValue,
}) => {
  const { img, title, count, id, priceTotal } = product;

  return (
    <section className="product">
      <div className="product__img">
        <img src={`../public/img/${img}`} alt="{product.title}" />
      </div>
      <div className="product__title">{title}</div>
      <Count
        count={count}
        increase={increase}
        decrease={decrease}
        id={id}
        changeValue={changeValue}
      />
      <div className="product__price">{priceFormatter(priceTotal)}$</div>
      <div className="product__controls">
        <button
          type="button"
          onClick={() => {
            deleteProduct(id);
          }}
        >
          <svg width="24" height="24">
            <use href="../public/icons/close.svg" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Product;
