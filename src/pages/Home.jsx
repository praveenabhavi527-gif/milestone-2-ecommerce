import { useSearchParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import ProductCard from '../components/ProductCard';
import Status from '../components/Status';

export default function Home() {
  // Filters live in the URL, so they are kept when the user presses Back.
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const search = params.get('search') ?? '';
  const sort = params.get('sort') ?? '';

  const categories = useFetch('/products/categories');
  const products = useFetch(category ? `/products/category/${encodeURIComponent(category)}` : '/products');

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const visible = (products.data ?? []).filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );
  if (sort) visible.sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price));

  return (
    <>
      <h1>Products</h1>
      <div className="filters">
        <input type="search" aria-label="Search by title" placeholder="Search by title"
          value={search} onChange={(e) => update('search', e.target.value)} />
        <select aria-label="Category" value={category} onChange={(e) => update('category', e.target.value)}>
          <option value="">All categories</option>
          {categories.data?.map((name) => <option key={name} value={name}>{name}</option>)}
        </select>
        <select aria-label="Sort by price" value={sort} onChange={(e) => update('sort', e.target.value)}>
          <option value="">Default order</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      <Status loading={products.loading} error={products.error} />
      {products.data && visible.length === 0 && <p className="status">No products match your search.</p>}
      <div className="grid">
        {visible.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </>
  );
}
