import React, { useState } from "react";
import { useDispatch } from "react-redux";
import bread from "../images/bread.jpg";
import hamburger from "../images/Hamburger.jpg";
import pizza from "../images/pizza (1).jpg";
import cake from "../images/Cake.jpg";

export const data = [
  { id: 1, name: "Pizza", quantity: 5, price: 10, description: "Pizza1", image: pizza },
  { id: 2, name: "Hamburger", quantity: 5, price: 15, description: "Hamburger1", image: hamburger },
  { id: 3, name: "Bread", quantity: 5, price: 20, description: "Bread1", image: bread },
  { id: 4, name: "Cake", quantity: 5, price: 30, description: "Cake", image: cake },
];

export default function ProductList() {
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState<number>(1);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setQuantity(val >= 1 ? val : 1); // luôn >=1
  };

  const handleAddToCart = (productId: number) => {
    dispatch({
      type: "ADD",
      payload: { id: productId, quantity },
    });
  };

  return (
    <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
      <div className="panel panel-primary">
        <div className="panel-heading">
          <h1 className="panel-title">List Products</h1>
        </div>
        <div className="panel-body" id="list-product">
          {data.map((item) => (
            <div key={item.id}>
              <div className="media product">
                <div className="media-left">
                  <img className="media-object" src={item.image} alt={item.name} width={100} />
                </div>
                <div className="media-body">
                  <h4 className="media-heading">{item.name}</h4>
                  <p>{item.description}</p>
                  <input
                    onChange={handleChange}
                    type="number"
                    value={quantity}
                    style={{ width: "60px" }}
                  />
                  <a
                    onClick={() => handleAddToCart(item.id)}
                    className="price"
                    style={{ cursor: "pointer", marginLeft: "10px" }}
                  >
                    {item.price} USD
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
