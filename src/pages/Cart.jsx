import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, total, changeQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return <p className="status">Your cart is empty. <Link to="/">Continue Shopping</Link></p>;
  }

  return (
    <>
      <h1>Your cart</h1>
      <ul className="cart">
        {items.map(({ id, title, image, price, quantity }) => (
          <li key={id}>
            <img src={image} alt="" />
            <div className="info">
              <Link to={`/product/${id}`}>{title}</Link>
              <p>${price.toFixed(2)} each</p>
            </div>
            <div className="quantity">
              <button aria-label={`Decrease ${title}`} disabled={quantity === 1} onClick={() => changeQuantity(id, -1)}>−</button>
              <span>{quantity}</span>
              <button aria-label={`Increase ${title}`} onClick={() => changeQuantity(id, 1)}>+</button>
            </div>
            <strong>${(price * quantity).toFixed(2)}</strong>
            <button onClick={() => removeItem(id)}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="price">Grand total: ${total.toFixed(2)}</p>
    </>
  );
}
