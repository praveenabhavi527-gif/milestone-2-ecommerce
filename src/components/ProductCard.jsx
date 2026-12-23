import { Link } from 'react-router-dom';
import AddToCartButton from './AddToCartButton';

export default function ProductCard({ product }) {
  const { id, title, price, image, rating } = product;

  return (
    <article className="card">
      <Link to={`/product/${id}`}>
        <img src={image} alt={title} />
        <h2>{title}</h2>
      </Link>
      <p>★ {rating.rate} ({rating.count})</p>
      <p className="price">${price.toFixed(2)}</p>
      <AddToCartButton product={product} />
    </article>
  );
}
