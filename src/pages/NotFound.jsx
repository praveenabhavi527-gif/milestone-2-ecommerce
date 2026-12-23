import { Link } from 'react-router-dom';

export default function NotFound() {
  return <p className="status">404: this page doesn’t exist. <Link to="/">Go to products</Link></p>;
}
