'use client';
import { useState } from 'react';

export default function Home() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const foods = [
    { id: 1, name: 'Pizza', price: 1000, image: '🍕' },
    { id: 2, name: 'Burger', price: 500, image: '🍔' },
    { id: 3, name: 'Donor Bun', price: 500, image: '🌯' }
  ];

  const addToCart = (food) => {
    const existingItem = cart.find(item => item.id === food.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === food.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...food, quantity: 1 }]);
    }
  };

  const removeFromCart = (foodId) => {
    setCart(cart.filter(item => item.id !== foodId));
  };

  const updateQuantity = (foodId, delta) => {
    setCart(cart.map(item => {
      if (item.id === foodId) {
        const newQuantity = item.quantity + delta;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleOrder = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert(`Order placed successfully! Total: ₹${getTotalPrice()}`);
    setCart([]);
    setShowCart(false);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>🍽️ Food Ordering App</h1>
        <button
          style={styles.cartButton}
          onClick={() => setShowCart(!showCart)}
        >
          🛒 Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </button>
      </header>

      <main style={styles.main}>
        <div style={styles.foodGrid}>
          {foods.map(food => (
            <div key={food.id} style={styles.foodCard}>
              <div style={styles.foodImage}>{food.image}</div>
              <h2 style={styles.foodName}>{food.name}</h2>
              <p style={styles.foodPrice}>₹{food.price}</p>
              <div style={styles.buttonGroup}>
                <button
                  style={styles.buyButton}
                  onClick={() => {
                    addToCart(food);
                    alert(`${food.name} added to cart!`);
                  }}
                >
                  Buy Now
                </button>
                <button
                  style={styles.addToCartButton}
                  onClick={() => addToCart(food)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {showCart && (
          <div style={styles.cartOverlay} onClick={() => setShowCart(false)}>
            <div style={styles.cartModal} onClick={(e) => e.stopPropagation()}>
              <div style={styles.cartHeader}>
                <h2 style={styles.cartTitle}>Your Cart</h2>
                <button
                  style={styles.closeButton}
                  onClick={() => setShowCart(false)}
                >
                  ✕
                </button>
              </div>

              {cart.length === 0 ? (
                <p style={styles.emptyCart}>Your cart is empty</p>
              ) : (
                <>
                  <div style={styles.cartItems}>
                    {cart.map(item => (
                      <div key={item.id} style={styles.cartItem}>
                        <div style={styles.cartItemInfo}>
                          <span style={styles.cartItemImage}>{item.image}</span>
                          <div>
                            <p style={styles.cartItemName}>{item.name}</p>
                            <p style={styles.cartItemPrice}>₹{item.price}</p>
                          </div>
                        </div>
                        <div style={styles.quantityControls}>
                          <button
                            style={styles.quantityButton}
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            −
                          </button>
                          <span style={styles.quantity}>{item.quantity}</span>
                          <button
                            style={styles.quantityButton}
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            +
                          </button>
                          <button
                            style={styles.removeButton}
                            onClick={() => removeFromCart(item.id)}
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={styles.cartFooter}>
                    <div style={styles.total}>
                      <span style={styles.totalLabel}>Total:</span>
                      <span style={styles.totalAmount}>₹{getTotalPrice()}</span>
                    </div>
                    <button
                      style={styles.orderButton}
                      onClick={handleOrder}
                    >
                      Place Order
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </main>

      <footer style={styles.footer}>
        <p>© 2024 Food Ordering App - Delicious food delivered to your door!</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#000000',
    color: '#FFFFFF',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    backgroundColor: '#FFD700',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '4px solid #FFFFFF',
  },
  title: {
    margin: 0,
    color: '#000000',
    fontSize: '28px',
  },
  cartButton: {
    backgroundColor: '#000000',
    color: '#FFD700',
    border: '2px solid #FFD700',
    padding: '12px 24px',
    fontSize: '16px',
    cursor: 'pointer',
    borderRadius: '8px',
    fontWeight: 'bold',
  },
  main: {
    padding: '40px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  foodGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px',
  },
  foodCard: {
    backgroundColor: '#FFFFFF',
    color: '#000000',
    borderRadius: '12px',
    padding: '24px',
    textAlign: 'center',
    border: '3px solid #FFD700',
    transition: 'transform 0.2s',
  },
  foodImage: {
    fontSize: '80px',
    marginBottom: '16px',
  },
  foodName: {
    fontSize: '24px',
    margin: '12px 0',
    color: '#000000',
  },
  foodPrice: {
    fontSize: '22px',
    color: '#FFD700',
    fontWeight: 'bold',
    margin: '12px 0',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '16px',
  },
  buyButton: {
    flex: 1,
    backgroundColor: '#FFD700',
    color: '#000000',
    border: 'none',
    padding: '12px',
    fontSize: '16px',
    cursor: 'pointer',
    borderRadius: '8px',
    fontWeight: 'bold',
  },
  addToCartButton: {
    flex: 1,
    backgroundColor: '#000000',
    color: '#FFD700',
    border: '2px solid #FFD700',
    padding: '12px',
    fontSize: '16px',
    cursor: 'pointer',
    borderRadius: '8px',
    fontWeight: 'bold',
  },
  cartOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  cartModal: {
    backgroundColor: '#FFFFFF',
    color: '#000000',
    borderRadius: '12px',
    padding: '24px',
    maxWidth: '500px',
    width: '90%',
    maxHeight: '80vh',
    overflow: 'auto',
    border: '4px solid #FFD700',
  },
  cartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    borderBottom: '2px solid #FFD700',
    paddingBottom: '12px',
  },
  cartTitle: {
    margin: 0,
    color: '#000000',
  },
  closeButton: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#000000',
  },
  emptyCart: {
    textAlign: 'center',
    padding: '40px',
    color: '#666',
  },
  cartItems: {
    marginBottom: '20px',
  },
  cartItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    borderBottom: '1px solid #FFD700',
  },
  cartItemInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  cartItemImage: {
    fontSize: '32px',
  },
  cartItemName: {
    margin: '0 0 4px 0',
    fontWeight: 'bold',
  },
  cartItemPrice: {
    margin: 0,
    color: '#FFD700',
    fontWeight: 'bold',
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  quantityButton: {
    backgroundColor: '#FFD700',
    color: '#000000',
    border: 'none',
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  quantity: {
    minWidth: '30px',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  removeButton: {
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '20px',
    marginLeft: '8px',
  },
  cartFooter: {
    borderTop: '2px solid #FFD700',
    paddingTop: '16px',
  },
  total: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '16px',
  },
  totalLabel: {
    color: '#000000',
  },
  totalAmount: {
    color: '#FFD700',
  },
  orderButton: {
    width: '100%',
    backgroundColor: '#FFD700',
    color: '#000000',
    border: 'none',
    padding: '16px',
    fontSize: '18px',
    cursor: 'pointer',
    borderRadius: '8px',
    fontWeight: 'bold',
  },
  footer: {
    backgroundColor: '#FFD700',
    color: '#000000',
    textAlign: 'center',
    padding: '20px',
    marginTop: '40px',
    borderTop: '4px solid #FFFFFF',
  },
};
