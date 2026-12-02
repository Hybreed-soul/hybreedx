import { useEffect, useState } from "react";
import { gallery } from "../data/gallery";

function Photo({ item, className }) {
  if (item.src) {
    return <img src={item.src} alt={item.caption} className={className} />;
  }
  return (
    <div
      className={`flex items-center justify-center bg-slate-950 text-slate-500 ${className}`}
    >
      Add photo
    </div>
  );
}

export default function Gallery() {
  const [open, setOpen] = useState(null);
  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % gallery.length);
      if (e.key === "ArrowLeft")
        setOpen((i) => (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const current = isOpen ? gallery[open] : null;

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-amber-300">Gallery</h1>
        <p className="mt-2 text-slate-300">
          Moments from the road, the stage and the rooms in between.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setOpen(index)}
            className="group overflow-hidden rounded-xl bg-slate-800 text-left"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <Photo
                item={item}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <p className="font-semibold">{item.caption}</p>
              <p className="text-sm text-slate-400">{item.event}</p>
            </div>
          </button>
        ))}
      </div>

      {current && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
          onClick={() => setOpen(null)}
        >
          <div
            className="flex w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Photo
              item={current}
              className="max-h-[70vh] w-full rounded-xl object-contain py-24"
            />
            <p className="mt-4 text-xl font-semibold">{current.caption}</p>
            <p className="text-slate-400">{current.event}</p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={() =>
                  setOpen((open - 1 + gallery.length) % gallery.length)
                }
                className="rounded bg-slate-700 px-4 py-2 hover:bg-slate-600"
              >
                Previous
              </button>
              <button
                onClick={() => setOpen(null)}
                className="rounded bg-amber-300 px-4 py-2 font-semibold text-slate-900 hover:bg-amber-200"
              >
                Close
              </button>
              <button
                onClick={() => setOpen((open + 1) % gallery.length)}
                className="rounded bg-slate-700 px-4 py-2 hover:bg-slate-600"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
