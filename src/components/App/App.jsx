import "./App.css";

import "./reset.scss";
import "./base.scss";
import "./section-card.scss";

import Title from "./../Title/Title";
import Cart from "../Cart/Cart";

function App() {
  return (
    <div>
      <section className="section-card">
        <header className="section-card__title">
          <div className="container">
            <Title />
          </div>
        </header>

        <div className="section-card__body">
          <div className="container">
            <Cart />
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
