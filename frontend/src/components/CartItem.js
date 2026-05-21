import React from "react";

export default function CartItem({ item, onRemove, onUpdate }) {
  const lineTotal = item.price * item.qty;

  return (
    <div className="cart-item">
      <img src={item.imageUrl} alt={item.name} />
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p className="cart-item-price">₹{item.price.toLocaleString()}</p>
        <div className="item-controls">
          <button onClick={() => onUpdate(item.id, Math.max(1, item.qty - 1))}>-</button>
          <input
            type="number"
            value={item.qty}
            min={1}
            onChange={(e) => onUpdate(item.id, Math.max(1, Number(e.target.value) || 1))}
          />
          <button onClick={() => onUpdate(item.id, item.qty + 1)}>+</button>
        </div>
      </div>
      <div className="cart-item-actions">
        <span className="cart-item-total">₹{lineTotal.toLocaleString()}</span>
        <button className="btn-danger" onClick={() => onRemove(item.id)}>
          Remove
        </button>
      </div>
    </div>
  );
}
