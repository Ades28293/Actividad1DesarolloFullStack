import useLocalStorage from "../hooks/useLocalStorage";

import CartContext from "./CartContext";

function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage("relatos-de-papel:cart", []);

  // Agregar un libro al carrito
  function addBook(book) {
    setCart((previousCart) => {
      const existingBook = previousCart.find((item) => item.id === book.id);

      if (existingBook) {
        // No superar el stock disponible
        if (existingBook.quantity >= book.stock) {
          return previousCart;
        }

        return previousCart.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      if (book.stock <= 0) {
        return previousCart;
      }

      return [...previousCart, { ...book, quantity: 1 }];
    });
  }

  // Eliminar un libro del carrito
  function removeBook(bookId) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== bookId),
    );
  }

  // Vaciar el carrito
  function clearCart() {
    setCart([]);
  }

  // Calcular cantidad total de libros
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Calcular importe total
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addBook,
        removeBook,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
