// Описываем, какие данные (props) этот компонент принимает извне
interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  category: string;
  onAdd: () => void; // Функция, которая сработает при клике
}

export function ProductCard({ name, price, image, category, onAdd }: ProductCardProps) {

  // Проверяем, является ли "image" ссылкой или просто текстом (эмодзи)
  const isUrl = image.startsWith('http') || image.startsWith('https') || image.startsWith('/');
  return (
    <div className="product-card">
      <div className="product-icon">
        {isUrl ? (
          <img src={image} alt={name} style={{ width: '100%', height: '150px', objectFit: 'contain' }} />
        ) : (
          <span>{image}</span>
        )}
      </div>
        <div className="category-badge">{category}</div>
      
      <h3>{name}</h3>
      <p className="price">${price}</p>
      <button className="buy-btn" onClick={onAdd}>Купить</button>
    </div>
  );
}