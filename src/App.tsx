import "./App.css";
import Layout from "./layout/Layout";
import Meals from "./components/Meals";
import { CartProvider } from "./components/CartContext";

function App() {
  return (
    <>
      <CartProvider>
        <Layout />
        <Meals />
      </CartProvider>
    </>
  );
}

export default App;
