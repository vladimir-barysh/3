export default function FirstCard({ product }) {
  if (!product) return null;
  return (
    <article className="card">
      <img
        src="/images/fins.jpg"
        alt={product.name}
        className="card__img"
        loading="lazy"
      />
      <h3 className="card__title">{product.name}</h3>
      <div className="card__price">{product.price} ₽</div>
    </article>
  );
}