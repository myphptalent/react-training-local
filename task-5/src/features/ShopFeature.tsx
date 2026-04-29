import { createContext, useContext, useState } from "react";
import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
//import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../contexts/AuthContext";

import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

type Product = { id: string; title: string; price: number; image: string };

type CartItem = { product: Product; qty: number };

type CartState = {
  items: CartItem[];
  add: (product: Product) => void;
  remove: (id: string) => void;
  clear: () => void;
  total: () => number;
};

const CartContext = createContext<CartState>({
  items: [],
  add: (_product: Product) => {},
  remove: (_id: string) => {},
  clear: () => {},
  total: () => 0,
});

export function useCart() {
  return useContext(CartContext);
}

const PRODUCTS: Product[] = [
  { id: "p1", title: "Computer", price: 250.99, image: "/computer.jpeg" },
  { id: "p2", title: "Laptop", price: 300.99, image: "/laptop.png" },
  { id: "p3", title: "Mobile", price: 150.99, image: "/mobile.jpg" },
  { id: "p4", title: "Tablet", price: 200.00, image: "/tablet.png" },
  { id: "p5", title: "Headphones", price: 10.99, image: "/headphone.jpg" },
  { id: "p6", title: "Speaker", price: 20.99, image: "/speaker.jpeg" },
];

export default function ShopFeature() {
  const [items, setItems] = useState<CartItem[]>([]);

  const cart = {
    items,
    add: (p: Product) => {
      setItems((s) => {
        const found = s.find((i) => i.product.id === p.id);
        //console.log("found", found);
        if (found) return s.map((i) => (i.product.id === p.id ? { ...i, qty: i.qty + 1 } : i));
        return [...s, { product: p, qty: 1 }];
      });
      toast.success("Product is added in the Cart.");
    },
    remove: (id: string) => setItems((s) => s.filter((i) => i.product.id !== id)),
    clear: () => setItems([]),
    total: () => items.reduce((acc, it) => acc + it.product.price * it.qty, 0),
  };

  return (
    <CartContext.Provider value={cart}>
      <section className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 mt-6 transition-colors duration-300">
        <ToastContainer
          position="top-right"
          autoClose={1500}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
        />
        <main>
          <Routes>
            <Route index element={<ProductList />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="." replace />} />
          </Routes>
        </main>
      </section>
    </CartContext.Provider>
  );
}

function ProductList() {
  const { add } = useCart();
  return (
    <section>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
          <div>
            <h3 className="text-3xl font-bold">Shop Products</h3>
            <p className="text-gray-600 dark:text-gray-400">Choose an item and add it to your cart.</p>
          </div>
          <div className="inline-flex gap-2">
            <Link to="/shop/cart" className="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition">
              View Cart
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((p: Product) => (
            <div key={p.id} className="border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm hover:shadow-lg transition bg-white dark:bg-gray-700 overflow-hidden">
              <div className="aspect-w-4 aspect-h-3 mb-4">
                <div className="overflow-hidden rounded-lg">
                  <LazyLoadImage
                    src={p.image}
                    alt={p.title}
                    effect="blur"
                    //placeholderSrc="/public/skeleton.png"
                    className="w-full h-48 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </div>
              <div className="text-xl font-semibold mb-2">{p.title}</div>
              <div className="text-gray-700 dark:text-gray-300 mb-4">${p.price.toFixed(2)}</div>
              <button
                className="w-full py-2 bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700 text-white rounded-lg transition"
                onClick={() => add(p)}
              >
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CartPage() {
  const { items, remove, clear, total } = useCart();
  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h3 className="text-3xl font-bold">Your Cart</h3>
          <p className="text-gray-600 dark:text-gray-400">Review items before checkout.</p>
        </div>
        <div className="inline-flex gap-2">
          <Link to="/shop" className="px-4 py-2 border border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 transition">
            Continue Shopping
          </Link>
          <button onClick={clear} className="px-4 py-2 bg-red-500 dark:bg-red-600 text-white rounded-lg hover:bg-red-600 dark:hover:bg-red-700 transition">
            Clear Cart
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 p-6 text-gray-600 dark:text-gray-300">Your cart is empty.</div>
      ) : (
        <div className="space-y-4">
          <ul className="space-y-3">
            {items.map((it) => (
              <li key={it.product.id} className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 bg-white dark:bg-gray-700">
                <div>
                  <div className="font-semibold">{it.product.title}</div>
                  <div className="text-gray-600 dark:text-gray-400">Qty: {it.qty}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="font-semibold">${(it.product.price * it.qty).toFixed(2)}</div>
                  <button
                    className="px-3 py-1 bg-gray-200 dark:bg-gray-600 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition"
                    onClick={() => remove(it.product.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 p-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <div className="text-lg font-semibold">Total: ${total().toFixed(2)}</div>
            <Link to="/shop/checkout" className="px-5 py-3 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}

function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 p-8 text-center text-gray-600 dark:text-gray-400">
        Your cart is empty.
      </div>
    );
  }

  const submit = () => {
    clear();
    navigate("/shop", { replace: true });
    // eslint-disable-next-line no-alert
    alert("Order placed — thank you!");
  };

  return (
    <section className="space-y-6">
      <div>
        <h3 className="text-3xl font-bold">Checkout</h3>
        <p className="text-gray-600 dark:text-gray-400">Confirm your order before placing it.</p>
      </div>

      <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 p-6 shadow-sm space-y-4">
        <div className="flex justify-between text-gray-700 dark:text-gray-300">
          <span>Items</span>
          <span>{items.length}</span>
        </div>
        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>${total().toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={submit}
        className="w-full py-3 bg-green-600 dark:bg-green-700 text-white rounded-2xl font-semibold hover:bg-green-700 dark:hover:bg-green-600 transition"
      >
        Place Order
      </button>
    </section>
  );
}

function ProtectedRoute({ children }: { children: React.ReactElement }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}