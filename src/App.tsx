import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ProductCard } from './ProductCard';
import './App.css';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

function App() {

  // 1. В начале функции App добавь:
const [searchQuery, setSearchQuery] = useState('');

  // 1. Состояние товаров
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('shop_products');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'iPhone 15', price: 900, image: '📱', category: 'smartphones' },
      { id: 2, name: 'MacBook Air', price: 1200, image: '💻', category: 'laptops' },
      { id: 3, name: 'AirPods Pro', price: 250, image: '🎧', category: 'accessories' }

    ];
  });

  // Авторизация
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('is_admin') === 'true');
  const [password, setPassword] = useState('');

  // Состояния формы
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newImage, setNewImage] = useState('');
  const [newCategory, setNewCategory] = useState('smartphones');

  // Состояние корзины
  const [cart, setCart] = useState<Product[]>([]);

  // Сохранение данных
  useEffect(() => {
    localStorage.setItem('shop_products', JSON.stringify(products));
    localStorage.setItem('is_admin', isAdmin.toString());
  }, [products, isAdmin]);

  // Функции
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1234') {
      setIsAdmin(true);
      setPassword('');
    } else {
      alert('Неверный пароль!');
    }
  };

  const handleLogout = () => setIsAdmin(false);
  const addToCart = (product: Product) => setCart([...cart, product]);
  const removeFromCart = (index: number) => setCart(cart.filter((_, i) => i !== index));
  const deleteFromBase = (id: number) => setProducts(products.filter(p => p.id !== id));
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice) return;
    const newProduct: Product = {
      id: Date.now(),
      name: newName,
      price: Number(newPrice),
      image: newImage || '📦',
      category: newCategory
    };
    setProducts([...products, newProduct]);
    setNewName(''); setNewPrice(''); setNewImage('');
  };

  const filteredProducts = products.filter(product =>
  product.name.toLowerCase().includes(searchQuery.toLowerCase())
);

  return (

    
    <Router>
      <div className="shop-container">
        <nav className="main-nav">
          <div className="nav-links">
            <Link to="/" className="nav-link">🏠 Магазин</Link>
            <Link to="/admin" className="nav-link">⚙️ Админка</Link>
          </div>
          <Link to="/cart" className="cart-link">
            🛒 Корзина <span className="cart-count">{cart.length}</span>
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={
            <div className="page">
              <header className="page-header">
  <h1>Витрина товаров</h1>
  <div className="search-bar">
    <input 
      type="text" 
      placeholder="Поиск товаров..." 
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="search-input"
    />
  </div>
</header>
              <main className="product-grid">
  {filteredProducts.length > 0 ? (
    filteredProducts.map(product => (
      <ProductCard key={product.id} {...product} onAdd={() => addToCart(product)} />
    ))
  ) : (
    <p className="no-results">Товары не найдены 🔍</p>
  )}
</main>
            </div>
          } />

          <Route path="/cart" element={
            <div className="page cart-page">
              <h1>Ваша корзина</h1>
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <p>Пусто 🛍️</p>
                  <Link to="/">На главную</Link>
                </div>
              ) : (
                <div className="cart-content">
                  <div className="cart-items">
                    {cart.map((item, index) => (
                      <div key={index} className="cart-item">
                        <span>{item.image}</span>
                        <div className="item-info"><h4>{item.name}</h4><p>${item.price}</p></div>
                        <button onClick={() => removeFromCart(index)}>❌</button>
                      </div>
                    ))}
                  </div>
                  <div className="cart-total">
                    <h3>Итого: ${totalPrice}</h3>
                    <button className="pay-btn" onClick={() => alert('Заказ принят!')}>Оформить</button>
                  </div>
                </div>
              )}
            </div>
          } />

          <Route path="/admin" element={
            <div className="page admin-page">
              {!isAdmin ? (
                <div className="login-box">
                  <h2>Вход</h2>
                  <form onSubmit={handleLogin}>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Пароль (1234)" />
                    <button type="submit" className="save-btn">Войти</button>
                  </form>
                </div>
              ) : (
                <>
                  <div className="admin-header">
                    <h1>Админка</h1>
                    <button onClick={handleLogout} className="del-btn" style={{width: 'auto'}}>Выйти</button>
                  </div>
                  <section className="admin-form-section">
                    <form onSubmit={addProduct} className="admin-form">
                      <input placeholder="Название" value={newName} onChange={e => setNewName(e.target.value)} />
                      <input type="number" placeholder="Цена" value={newPrice} onChange={e => setNewPrice(e.target.value)} />
                      <input placeholder="URL картинки" value={newImage} onChange={e => setNewImage(e.target.value)} />
                      <select value={newCategory} onChange={e => setNewCategory(e.target.value)}>
                        <option value="smartphones">Смартфоны</option>
                        <option value="laptops">Ноутбуки</option>
                      </select>
                      <button type="submit" className="save-btn">Добавить</button>
                    </form>
                  </section>
                  <div className="admin-list">
                    {filteredProducts.map(p => (
                      <div key={p.id} className="admin-item">
                        <span>{p.name} — ${p.price}</span>
                        <button onClick={() => deleteFromBase(p.id)} className="del-btn" style={{width: 'auto'}}>Удалить</button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;