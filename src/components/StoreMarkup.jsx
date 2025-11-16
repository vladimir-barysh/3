function getDiscountedPrice(originalPrice, discountPercentage) {
  const discountAmount = (originalPrice * discountPercentage) / 100;
  return originalPrice - discountAmount;
}

export default function StoreMarkup({product}) {
  const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL'];
  const availableSize = product?.swimsuitSize?.size;

  return (
    <div className="container">
      <div className="images-container">
        <img src="/images/2.jpg" className="thumb" data-large="/images/2large.jpg" alt="" />
        <img src="/images/3.jpg" className="thumb" data-large="/images/3large.jpg" alt="" />
        <img src="/images/4.jpg" className="thumb" data-large="/images/4large.jpg" alt="" />
      </div>

      <div className="main-image">
        <img src="/images/1large.jpg" id="largeImage" alt="" />
      </div>

      <div className="details-container">
        <h1>{product.name}</h1>

        <div className="link-container">
          <a href="#" className="sport-swimsuits">Спортивные купальники</a>
          <a href="#" className="all-models">Все модели</a>
          <a href="#" className="swimsuits">Купальники</a>
        </div>

        <div className="price-container">
          <span className="old-price">{product.price} ₽</span>
          <span className="discount-price">{getDiscountedPrice(product.price, 5)} ₽</span>
          <span className="final-price">{getDiscountedPrice(product.price, 15)} ₽</span>
          <span className="promo-text"> - с промокодом</span>
        </div>
        
        <div className="instock-container">
          <div className="info-item">
            <span>В наличии в магазине <a href="#" className="arena">Arena</a></span>
          </div>
          <div className="info-item">
            <span>Бесплатная доставка</span>
          </div>
        </div>

        <div className="sizes-table">
          <h3>Размеры</h3>
          <div className="sizes-row">
            {ALL_SIZES.map((size) => (
              <div
                key={size}
                className={`size-box ${size === availableSize ? "available" : "unavailable"}`}
              >
                {size}
              </div>
            ))}
          </div>
        </div>

        <div className="buttons-container">
          <button className="buy-button" id="buy">КУПИТЬ</button>
          <button className="favorities-button" id="add-fav">В ИЗБРАННОЕ</button>
        </div>
        
        <div className="quantity-container">
          <button className="decrease-button" id="decrease">-</button>
          <input className="input-text" type="text" id="quantity" value="1" readOnly />
          <button className="increase-button" id="increase">+</button>
        </div>

        <div className="description-container">
          <p>{product.description}</p>
        </div>

        <div className="share-container">
          <span className="share-text">ПОДЕЛИТЬСЯ:</span>
          <button className="vk-link" id="vk"><img src="/images/vk.png" className="vk" alt="VK" /></button>
          <button className="tg-link" id="tg"><img src="/images/tg.png" className="vk" alt="TG" /></button>
          <button className="inst-link" id="inst"><img src="/images/inst.png" className="vk" alt="Instagram" /></button>
        </div>
      </div>
    </div>
  );
}
