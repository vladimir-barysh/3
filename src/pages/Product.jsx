import { useEffect, useState } from 'react'
import StoreMarkup from '../components/StoreMarkup'
import '../styles/product.css'

export default function Product() {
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

  const swimsuitProduct = products.find((p) => p.category && p.category.name === 'swimsuit');
  

  if (loading) {
    return <div>Загрузка...</div>;
  }
  if (error) {
    return <div>Ошибка: {error}</div>;
  }

  return (
    <>
      <StoreMarkup product={swimsuitProduct}/>
    </>
  )
}
