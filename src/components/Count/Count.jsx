import "./Count.scss";

const Count = ({ count, increase, decrease, changeValue, id }) => {
  return (
    <div className="product__count">
      <div className="count">
        <div className="count__box">
          <input
            type="number"
            className="count__input"
            min="1"
            max="100"
            value={count}
            onChange={(e) => {
              changeValue(id, +e.target.value);
            }}
          />
        </div>

        <div className="count-controls">
          <svg
            width="14"
            height="8"
            onClick={() => {
              increase(id);
            }}
          >
            <use href="../public/icons/up.svg" />
          </svg>
          <svg
            width="14"
            height="8"
            onClick={() => {
              decrease(id);
            }}
          >
            <use href="../public/icons/down.svg" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Count;
