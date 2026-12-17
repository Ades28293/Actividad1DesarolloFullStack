import useLocalStorage from "../hooks/useLocalStorage";

import CartContext from "./CartContext";

function CartProvider({ children }) {

  const [cart, setCart] = useLocalStorage(
    "relatos-de-papel:cart",
    []
  );

  // Agregar una unidad de un libro al carrito
  function addBook(book) {

    setCart((previousCart) => {

      const existingBook = previousCart.find(
        (item) => item.id === book.id
      );

      if (existingBook) {

        // No superar el stock disponible
        if (existingBook.quantity >= book.stock) {
          return previousCart;
        }

        return previousCart.map((item) =>
          item.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // No agregar libros sin existencias
      if (book.stock <= 0) {
        return previousCart;
      }

      return [
        ...previousCart,
        { ...book, quantity: 1 }
      ];

    });
  }

  // Disminuir una unidad de un libro
  function decreaseBook(bookId) {

    setCart((previousCart) => {

      const existingBook = previousCart.find(
        (item) => item.id === bookId
      );

      // Si el libro no existe, no realizar cambios
      if (!existingBook) {
        return previousCart;
      }

      // Si solamente queda una unidad,
      // eliminar el libro del carrito
      if (existingBook.quantity <= 1) {

        return previousCart.filter(
          (item) => item.id !== bookId
        );
      }

      // Disminuir la cantidad en una unidad
      return previousCart.map((item) =>
        item.id === bookId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );

    });
  }

  // Eliminar todas las unidades de un libro
  function removeBook(bookId) {

    setCart((previousCart) =>
      previousCart.filter(
        (item) => item.id !== bookId
      )
    );
  }

  // Vaciar completamente el carrito
  function clearCart() {
    setCart([]);
  }

  // Calcular cantidad total de libros
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calcular importe total del carrito
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addBook,
        decreaseBook,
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