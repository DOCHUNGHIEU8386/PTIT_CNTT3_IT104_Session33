import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { Product } from "../interface/interface";

export default function Cart() {
  const dispatch = useDispatch();
  const cart: Product[] = useSelector((state: any) => state.cart);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
        <div className="panel panel-danger">
          <div className="panel-heading">
            <h1 className="panel-title">Your Cart</h1>
          </div>
          <div className="panel-body">Empty product in your cart</div>
        </div>
      </div>
    );
  }

  const handleUpdate = (id: number, value: number) => {
    dispatch({ type: "UPDATE", payload: { id, quantity: value } });
  };

  const handleDelete = (id: number) => {
    dispatch({ type: "DELETE", payload: id });
  };

  return (
    <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
      <div className="panel panel-danger">
        <div className="panel-heading">
          <h1 className="panel-title">Your Cart</h1>
        </div>
        <div className="panel-body">
          <table className="table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="my-cart-body">
              {cart.map((item: Product, index: number) => (
                <tr key={item.id}>
                  <th scope="row">{index + 1}</th>
                  <td>{item.name}</td>
                  <td>{item.price} USD</td>
                  <td>
                    <input
                      type="number"
                      value={item.quantity}
                      min={1}
                      onChange={(e) => handleUpdate(item.id, parseInt(e.target.value) || 1)}
                      style={{ width: "60px" }}
                    />
                  </td>
                  <td>
                    <button
                      onClick={() => handleUpdate(item.id, item.quantity)}
                      className="label label-info"
                    >
                      Update
                    </button>{" "}
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="label label-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot id="my-cart-footer">
              <tr>
                <td colSpan={4}>
                  There are <b>{totalItems}</b> items in your shopping cart.
                </td>
                <td colSpan={2} className="total-price text-left">
                  {totalPrice} USD
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
