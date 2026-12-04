import { currency } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem, isInCart, hasPack } = useCart();
  const owned = hasPack(product.id);
  const inCart = isInCart(product.id);
  const isFree = product.price === 0;
  const disabled = owned || inCart;

  let label = isFree ? "Add free pack" : "Add to cart";
  if (inCart) label = "In cart";
  if (owned) label = "In My Packs";

  const priceTag = isFree
    ? "Free"
    : `${currency}${product.price.toLocaleString("en-NG")}`;

  return (
    <article className="group flex flex-col border-2 border-slate-700 bg-slate-800 transition-colors hover:border-amber-300">
      <div className="relative aspect-square overflow-hidden bg-slate-950">
        {product.cover ? (
          <img
            src={product.cover}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display text-9xl text-amber-300">
            {product.name.charAt(0)}
          </div>
        )}
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-sm font-bold ${
            isFree
              ? "bg-teal-300 text-slate-950"
              : "bg-amber-300 text-slate-900"
          }`}
        >
          {priceTag}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-slate-400">{product.type}</p>
        <h3 className="mt-1 font-display text-2xl leading-tight">
          {product.name}
        </h3>
        <p className="mt-3 text-slate-300">{product.description}</p>
        <p className="mt-3 flex-1 italic text-slate-400">“{product.quote}”</p>

        <div className="mt-4">
          {product.previewAudio ? (
            <audio controls preload="none" className="w-full">
              <source src={product.previewAudio} />
            </audio>
          ) : (
            <p className="text-sm text-slate-500">Preview coming soon</p>
          )}
        </div>

        <button
          onClick={() => addItem(product)}
          disabled={disabled}
          className={`mt-5 w-full rounded-full py-3 font-semibold ${
            disabled
              ? "cursor-not-allowed bg-slate-700 text-slate-400"
              : "bg-amber-300 text-slate-900 hover:bg-amber-200"
          }`}
        >
          {label}
        </button>
      </div>
    </article>
  );
}
