export default function ThirdCard({product}) {
  return (
    <article className="card">
      <img
        src="/images/2.jpg"
        alt={product.name}
        className="card__img"
        loading="lazy"
      />
      <h3 className="card__title">{product.name}</h3>
      <div className="card__price">{product.price} ₽</div>
    </article>
  );
}