import { Link, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Status from '../components/Status';
import AddToCartButton from '../components/AddToCartButton';

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, loading, error } = useFetch(`/products/${encodeURIComponent(id)}`);

  if (loading || error) return <Status loading={loading} error={error} />;
  if (!product) return <p className="status">Product not found. <Link to="/">See all products</Link></p>;

  return (
    <article className="details">
      <img src={product.image} alt={product.title} />
      <div>
        <Link to="/">Back to products</Link>
        <h1>{product.title}</h1>
        <p>{product.category}</p>
        <p>★ {product.rating.rate} ({product.rating.count} ratings)</p>
        <p>{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <AddToCartButton product={product} />
      </div>
    </article>
  );
}
