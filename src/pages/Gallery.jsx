import { useEffect, useState } from "react";
import { gallery } from "../data/gallery";

function Photo({ item, className }) {
  if (item.src) {
    return <img src={item.src} alt={item.caption} className={className} />;
  }
  return (
    <div
      className={`flex min-h-48 min-w-64 items-center justify-center bg-slate-950 text-slate-500 ${className}`}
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
    <div className="space-y-10">
      <header>
        <h1 className="text-5xl text-white">Gallery</h1>
        <p className="mt-3 max-w-xl text-lg text-slate-300">
          Moments from the road, the stage and the rooms in between.
        </p>
      </header>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setOpen(index)}
            className={`bg-white p-3 pb-4 text-left shadow-[6px_6px_0_0_var(--color-slate-950)] transition-transform hover:rotate-0 ${
              index % 2 === 0 ? "rotate-1" : "-rotate-1"
            }`}
          >
            <div className="aspect-square overflow-hidden">
              <Photo item={item} className="h-full w-full object-cover" />
            </div>
            <p className="mt-3 font-semibold text-slate-900">{item.caption}</p>
            <p className="text-sm text-slate-700">{item.event}</p>
          </button>
        ))}
      </div>

      {current && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/95 p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="flex w-full max-w-3xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white p-4">
              <Photo
                item={current}
                className="max-h-[65vh] w-auto max-w-full object-contain"
              />
              <p className="mt-3 font-semibold text-slate-900">
                {current.caption}
              </p>
              <p className="text-sm text-slate-700">{current.event}</p>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() =>
                  setOpen((open - 1 + gallery.length) % gallery.length)
                }
                className="rounded-full border-2 border-slate-600 px-5 py-2 hover:border-slate-400"
              >
                Previous
              </button>
              <button
                onClick={() => setOpen(null)}
                className="rounded-full bg-amber-300 px-6 py-2 font-semibold text-slate-900 hover:bg-amber-200"
              >
                Close
              </button>
              <button
                onClick={() => setOpen((open + 1) % gallery.length)}
                className="rounded-full border-2 border-slate-600 px-5 py-2 hover:border-slate-400"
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
