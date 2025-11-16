import { useEffect, useState } from 'react'

import FirstCard from '../components/FirstCard'
import SecondCard from '../components/SecondCard'
import ThirdCard from '../components/ThirdCard'

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/products")
    .then((response) => {
      if (!response.ok) {
        throw new Error('Ошибка загрузки товаров');
      }
      return response.json();
    })
    .then((data) => {
      setProducts(data);
      setLoading(false);
    })
    .catch((error) => {
      console.error(error);
      setError(error.message);
      setLoading(false);
    });
  }, []);

  const finsProduct = products.find((p) => p.category && p.category.name === 'fins');
  const boardProduct = products.find((p) => p.category && p.category.name === 'board');
  const swimsuitProduct = products.find((p) => p.category && p.category.name === 'swimsuit');
  

  if (loading) {
    return <div>Загрузка...</div>;
  }
  if (error) {
    return <div>Ошибка: {error}</div>;
  }

  return (
    <div>
      <section className="hero">
        <h1>Добро пожаловать</h1>
        <p>Это главная страница нашего магазина.</p>
      </section>

      <section className="grid">
        <FirstCard product={finsProduct} />
        <SecondCard product={boardProduct}/>
        <ThirdCard product={swimsuitProduct}/>
      </section>
    </div>
  );
}
