import { useState } from "react";
import { contact, packages } from "../data/booking";

const emptyForm = { name: "", contactInfo: "", date: "", message: "" };

const inputClass =
  "w-full border-2 border-slate-700 bg-slate-900 p-3 outline-none focus:border-amber-300";

export default function Book() {
  const [selected, setSelected] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [fallback, setFallback] = useState("");

  const update = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setFallback("");

    const pack = packages.find((p) => p.id === selected);
    if (!pack) {
      setError("Please choose a package.");
      return;
    }
    if (!form.name.trim() || !form.contactInfo.trim()) {
      setError("Please add your name and your phone number or email.");
      return;
    }

    const text = [
      "Booking request from HybreedX",
      `Package: ${pack.name}`,
      `Name: ${form.name}`,
      `Contact: ${form.contactInfo}`,
      `Preferred date: ${form.date || "Not set"}`,
      `Message: ${form.message || "None"}`,
    ].join("\n");

    if (contact.whatsapp) {
      window.open(
        `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener",
      );
    } else if (contact.email) {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
        "Booking request: " + pack.name,
      )}&body=${encodeURIComponent(text)}`;
    } else {
      setFallback(text);
    }
  };

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-5xl text-white">Book a session</h1>
        <p className="mt-3 max-w-xl text-lg text-slate-300">
          Pick a package, tell me about it, and send the request.
        </p>
      </header>

      <section className="space-y-5">
        <h2 className="text-3xl">Choose a package</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {packages.map((p) => {
            const active = selected === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(p.id)}
                className={`border-2 p-6 text-left transition-colors ${
                  active
                    ? "border-amber-300 bg-amber-300 text-slate-900"
                    : "border-slate-700 bg-slate-800 hover:border-slate-500"
                }`}
              >
                <h3 className="font-display text-2xl leading-tight">
                  {p.name}
                </h3>
                <p
                  className={`mt-3 ${active ? "text-slate-800" : "text-slate-300"}`}
                >
                  {p.description}
                </p>
                <p
                  className={`mt-4 font-semibold ${
                    active ? "text-slate-900" : "text-amber-300"
                  }`}
                >
                  {p.price}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-3xl">Your details</h2>
        <form
          onSubmit={handleSubmit}
          className="space-y-5 border-2 border-slate-700 bg-slate-800 p-6 md:p-8"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-slate-300">Your name</label>
              <input
                type="text"
                value={form.name}
                onChange={update("name")}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-slate-300">
                Phone number or email
              </label>
              <input
                type="text"
                value={form.contactInfo}
                onChange={update("contactInfo")}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-slate-300">
              Preferred date (optional)
            </label>
            <input
              type="date"
              value={form.date}
              onChange={update("date")}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-slate-300">
              Tell me about it (optional)
            </label>
            <textarea
              rows="4"
              value={form.message}
              onChange={update("message")}
              className={inputClass}
            />
          </div>

          {error && <p className="text-red-400">{error}</p>}

          <button
            type="submit"
            className="rounded-full bg-amber-300 px-8 py-3 font-semibold text-slate-900 hover:bg-amber-200"
          >
            Send booking request
          </button>
        </form>
      </section>

      {fallback && (
        <section className="border-2 border-amber-300 bg-slate-950 p-6">
          <p className="font-semibold text-amber-300">
            Add your WhatsApp number or email in src/data/booking.js to send
            requests automatically. Here is the request:
          </p>
          <pre className="mt-3 whitespace-pre-wrap text-slate-300">
            {fallback}
          </pre>
        </section>
      )}
    </div>
  );
}
