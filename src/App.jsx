import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import Fitness from "./pages/Fitness";
import AdvertArena from "./pages/AdvertArena";
import AdsMoney from "./pages/AdsMoney";
import Gallery from "./pages/Gallery";
import Shop from "./pages/Shop";
import MyPacks from "./pages/MyPacks";
import Book from "./pages/Book";
import Cart from "./pages/Cart";
import PaymentComplete from "./pages/PaymentComplete";
import About from "./pages/About";
import PolicyPage from "./pages/PolicyPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/fitness" element={<Fitness />} />
        <Route path="/advert-arena" element={<AdvertArena />} />
        <Route path="/ads-money" element={<AdsMoney />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/my-packs" element={<MyPacks />} />
        <Route path="/book" element={<Book />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment-complete" element={<PaymentComplete />} />
        <Route path="/about" element={<About />} />
        <Route path="/terms" element={<PolicyPage kind="terms" />} />
        <Route path="/privacy" element={<PolicyPage kind="privacy" />} />
      </Route>
    </Routes>
  );
}
