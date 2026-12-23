export default function Status({ loading, error }) {
  if (loading) return <p className="status" role="status">Loading…</p>;
  if (error) {
    return (
      <p className="status" role="alert">
        We couldn’t load this. Check your connection and refresh the page.
      </p>
    );
  }
  return null;
}
