import { currency } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem, isInCart, hasPack } = useCart();
  const owned = hasPack(product.id);
  const inCart = isInCart(product.id);
  const isFree = product.price === 0;

  let label = isFree ? "Add free pack" : "Add to cart";
  if (inCart) label = "In cart";
  if (owned) label = "In My Packs";

  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-slate-800">
      {product.cover ? (
        <img
          src={product.cover}
          alt={product.name}
          className="h-48 w-full object-cover"
        />
      ) : (
        <div className="flex h-48 w-full items-center justify-center bg-slate-950 text-6xl font-bold text-amber-300">
          {product.name.charAt(0)}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm uppercase tracking-widest text-amber-300">
          {product.type}
        </p>
        <h3 className="mt-1 text-xl font-bold">{product.name}</h3>
        <p className="mt-2 text-slate-400">{product.description}</p>
        <p className="mt-3 flex-1 italic text-slate-300">"{product.quote}"</p>

        <div className="mt-4">
          {product.previewAudio ? (
            <audio controls preload="none" className="w-full">
              <source src={product.previewAudio} />
            </audio>
          ) : (
            <p className="text-sm text-slate-500">Preview coming soon</p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-2xl font-bold">
            {isFree ? "Free" : `${currency}${product.price.toFixed(2)}`}
          </p>
          <button
            onClick={() => addItem(product)}
            disabled={inCart || owned}
            className={`rounded px-4 py-2 font-semibold ${
              inCart || owned
                ? "cursor-not-allowed bg-slate-700 text-slate-400"
                : "bg-amber-300 text-slate-900 hover:bg-amber-200"
            }`}
          >
            {label}
          </button>
        </div>
      </div>
    </article>
  );
}
