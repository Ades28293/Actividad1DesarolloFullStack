
import books from './books';

const orderData = [
    // Pedidos del usuario 1
    { id: 'PED-001', userId: 1, date: '2026-12-01T15:00:00Z', bookId: 1, quantity: 1 },
    { id: 'PED-002', userId: 1, date: '2026-12-03T15:00:00Z', bookId: 3, quantity: 2 },
    { id: 'PED-003', userId: 1, date: '2026-12-05T15:00:00Z', bookId: 7, quantity: 1 },
    { id: 'PED-004', userId: 1, date: '2026-12-07T15:00:00Z', bookId: 10, quantity: 1 },
    { id: 'PED-005', userId: 1, date: '2026-12-09T15:00:00Z', bookId: 15, quantity: 2 },
    { id: 'PED-006', userId: 1, date: '2026-12-11T15:00:00Z', bookId: 20, quantity: 1 },

    // Pedidos del usuario 2
    { id: 'PED-007', userId: 2, date: '2026-12-01T15:00:00Z', bookId: 2, quantity: 1 },
    { id: 'PED-008', userId: 2, date: '2026-12-03T15:00:00Z', bookId: 4, quantity: 2 },
    { id: 'PED-009', userId: 2, date: '2026-12-05T15:00:00Z', bookId: 8, quantity: 1 },
    { id: 'PED-010', userId: 2, date: '2026-12-07T15:00:00Z', bookId: 12, quantity: 1 },
    { id: 'PED-011', userId: 2, date: '2026-12-10T15:00:00Z', bookId: 21, quantity: 2 },
    { id: 'PED-012', userId: 2, date: '2026-12-13T15:00:00Z', bookId: 30, quantity: 1 },

    // Pedidos del usuario 3
    { id: 'PED-013', userId: 3, date: '2026-12-02T15:00:00Z', bookId: 5, quantity: 1 },
    { id: 'PED-014', userId: 3, date: '2026-12-04T15:00:00Z', bookId: 9, quantity: 2 },
    { id: 'PED-015', userId: 3, date: '2026-12-06T15:00:00Z', bookId: 13, quantity: 1 },
    { id: 'PED-016', userId: 3, date: '2026-12-08T15:00:00Z', bookId: 17, quantity: 1 },
    { id: 'PED-017', userId: 3, date: '2026-12-10T15:00:00Z', bookId: 24, quantity: 2 },
    { id: 'PED-018', userId: 3, date: '2026-12-12T15:00:00Z', bookId: 28, quantity: 1 }
];

const orders = orderData.map((order) => {

    const book = books.find(
        (item) => item.id === order.bookId
    );

    return {
        id: order.id,
        userId: order.userId,
        date: order.date,
        status: 'Completado',
        items: [
            {
                bookId: book.id,
                title: book.title,
                unitPrice: book.price,
                quantity: order.quantity
            }
        ],
        total: Number((book.price * order.quantity).toFixed(2))
    };
});

export default orders;
