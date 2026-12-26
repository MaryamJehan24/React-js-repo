import { useState } from "react";

export default function Contact() {
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setMessage("");
  }
  return (
    <main className="mx-auto min-h-[70vh] max-w-5xl px-5 py-20">
      <p className="text-sm font-bold uppercase tracking-widest text-orange-700">Get in touch</p>
      <h1 className="mt-3 text-4xl font-black text-stone-900">Have a question?</h1>
      <p className="mt-4 max-w-2xl leading-7 text-stone-500">Send a message about a workshop or suggest a topic you would like to learn.</p>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="rounded-3xl bg-slate-900 p-8 text-white"><h2 className="text-2xl font-bold">We would love to hear from you.</h2><p className="mt-4 leading-7 text-slate-300">Share your feedback and help us make the learning experience more useful.</p><p className="mt-8 text-sm text-orange-300">Email</p><p className="font-semibold">hello@skillspring.example</p></div>
        <form onSubmit={handleSubmit} className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <label htmlFor="message" className="block text-sm font-semibold text-stone-700">Your message</label>
          <textarea id="message" required rows="5" value={message} onChange={(event) => { setMessage(event.target.value); setSubmitted(false); }} placeholder="I would like to know more about..." className="mt-2 w-full rounded-xl border border-stone-300 p-4 outline-none focus:border-orange-600 focus:ring-4 focus:ring-orange-100" />
          <button className="mt-4 w-full rounded-xl bg-orange-700 py-3 font-bold text-white hover:bg-orange-800">Send message</button>
          {submitted && <p role="status" className="mt-4 text-sm font-semibold text-green-700">Thanks! Your message has been recorded in this demo.</p>}
        </form>
      </div>
    </main>
  );
}
