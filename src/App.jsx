import { useState } from 'react';
import { Container, Box, Heading, Text } from '@chakra-ui/react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import CartModal from './components/CartModal';
import { products } from './data/products';
import SortControls from './components/SortControls';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [sortType, setSortType] = useState('default');

  // Добавить товар
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Очистить корзину
  const clearCart = () => {
    setCart([]);
  };

  const showMessage = () => {
    confirm("Спасибо за заказ!");
    clearCart();
  };

  // Логика сортировки
  const getSortedProducts = () => {
    let sorted = [...products]; // Создаем копию массива, чтобы не менять оригинал

    switch (sortType) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      default:
        return sorted; // По умолчанию порядок как в массиве данных
    }
  };

  const displayedProducts = getSortedProducts();

  return (
    <Box minH="100vh" bg="gray.50">
      <Header cartCount={cart.length} onOpenCart={() => setIsCartOpen(true)} />
      
      <Container maxW="container.xl" py={10} padding={5}>
        {/* Заголовок страницы */}
        <Box textAlign="center" mb={10} margin={5}>
          <Heading as="h1" size="xl" color="gray.800" mb={2}>
            Лучшие ягоды в шоколаде
          </Heading>
          <Text color="gray.600">Натуральные ингредиенты, ручная работа</Text>
        </Box>

        {/* Блок сортировки */}
        <SortControls 
          sortType={sortType} 
          onSortChange={setSortType} 
        />

        {/* Список товаров (передаем уже отсортированные данные) */}
        <ProductList products={displayedProducts} onAddToCart={addToCart} />

      </Container>

      <CartModal 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cart} 
        onClearCart={clearCart}
        showMessage={showMessage}
      />
    </Box>
  );
}

export default App;