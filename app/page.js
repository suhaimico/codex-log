"use client";

import { useState } from "react";

const junkFoods = [
  "burger", "cheeseburger", "fries", "french fries", "pizza", "hot dog",
  "donut", "doughnut", "candy", "chocolate", "chips", "crisps", "soda",
  "cola", "cookie", "cookies", "cake", "cupcake", "ice cream", "milkshake",
  "fried chicken", "nuggets", "nachos", "popcorn", "energy drink", "ramen",
];

const wholesomeFoods = [
  "apple", "banana", "orange", "strawberry", "blueberry", "grapes", "mango",
  "watermelon", "avocado", "broccoli", "carrot", "spinach", "salad", "tomato",
  "cucumber", "egg", "eggs", "chicken", "fish", "salmon", "rice", "oatmeal",
  "oats", "yogurt", "nuts", "almonds", "beans", "lentils", "sweet potato",
];

const examples = ["Pizza", "Apple", "French fries", "Broccoli"];

function classifyFood(value) {
  const food = value.trim().toLowerCase().replace(/[^a-z\s]/g, "").replace(/\s+/g, " ");
  if (!food) return null;
  if (junkFoods.includes(food)) return "junk";
  if (wholesomeFoods.includes(food)) return "wholesome";
  return "unknown";
}

export default function Home() {
  const [food, setFood] = useState("");
  const [result, setResult] = useState(null);

  function checkFood(event) {
    event?.preventDefault();
    setResult(classifyFood(food));
  }

  function tryExample(example) {
    setFood(example);
    setResult(classifyFood(example));
  }

  return (
    <main className="paper-grid min-h-screen overflow-hidden">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7 lg:px-8">
        <a href="#" className="display text-2xl font-bold tracking-tight">Junk or No<span className="text-coral">?</span></a>
        <span className="rounded-full border border-ink/15 bg-white/70 px-4 py-2 text-sm font-medium">A tiny food checker</span>
      </nav>

      <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-10 lg:px-8 lg:pt-20">
        <div aria-hidden="true" className="absolute -right-24 top-8 h-64 w-64 rounded-full bg-lime/50 blur-3xl" />
        <div aria-hidden="true" className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-coral/15 blur-3xl" />

        <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="mb-6 inline-flex wiggle items-center gap-2 rounded-full bg-lime px-4 py-2 text-sm font-bold uppercase tracking-wider">
              <span>✦</span> Snack smarter, simply
            </div>
            <h1 className="display max-w-2xl text-6xl font-semibold leading-[.98] tracking-[-.045em] sm:text-7xl lg:text-[5.6rem]">
              Is it junk<br />or is it <span className="relative italic text-coral">not?</span>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-8 text-ink/70">
              Type any food below for a quick, friendly check. No nutrition degree required.
            </p>

            <form onSubmit={checkFood} className="mt-9 max-w-xl">
              <label htmlFor="food" className="mb-2 block text-sm font-bold">What are you thinking of eating?</label>
              <div className="flex flex-col gap-3 rounded-[1.6rem] border-2 border-ink bg-white p-2 shadow-[6px_7px_0_#173D35] sm:flex-row">
                <input
                  id="food"
                  value={food}
                  onChange={(event) => { setFood(event.target.value); setResult(null); }}
                  placeholder="e.g. pizza, apple, broccoli..."
                  className="min-w-0 flex-1 rounded-2xl px-5 py-4 text-base outline-none placeholder:text-ink/35"
                />
                <button type="submit" className="rounded-2xl bg-ink px-7 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-coral focus:outline-none focus:ring-4 focus:ring-lime">
                  Check it →
                </button>
              </div>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              <span className="mr-1 text-ink/55">Try one:</span>
              {examples.map((example) => (
                <button key={example} onClick={() => tryExample(example)} className="rounded-full border border-ink/20 bg-white/80 px-3 py-1.5 font-medium transition hover:border-ink hover:bg-lime/60">
                  {example}
                </button>
              ))}
            </div>
          </div>

          <ResultCard result={result} food={food} />
        </div>

        <div className="relative mt-20 grid gap-4 border-t border-ink/15 pt-8 sm:grid-cols-3">
          {["Type a food", "Tap “Check it”", "Get a simple answer"].map((step, index) => (
            <div key={step} className="flex items-center gap-4 rounded-2xl bg-white/55 p-4">
              <span className="display flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/20 text-lg font-bold">{index + 1}</span>
              <span className="font-semibold">{step}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function ResultCard({ result, food }) {
  const content = {
    junk: { emoji: "🍟", tag: "Junk food", title: "Yep, it’s a treat!", text: "Delicious? Probably. Everyday fuel? Not quite. Enjoy it sometimes and keep your plate balanced.", color: "bg-coral" },
    wholesome: { emoji: "🥦", tag: "Not junk", title: "A feel-good choice!", text: "This one brings useful nutrients to the table. Your body will be happy to see it.", color: "bg-lime" },
    unknown: { emoji: "🤔", tag: "Not sure yet", title: "You stumped us!", text: "Try a simpler name, like “pizza” instead of a brand name. Food can also depend on how it’s made.", color: "bg-[#FFD98E]" },
  };

  if (!result) {
    return (
      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute -right-5 -top-5 h-full w-full rounded-[2.5rem] border-2 border-dashed border-ink/25" />
        <div className="relative flex min-h-[390px] flex-col items-center justify-center rounded-[2.5rem] border-2 border-ink bg-white p-10 text-center shadow-card">
          <div className="mb-7 flex h-28 w-28 items-center justify-center rounded-full bg-[#FFF1D6] text-6xl">🍽️</div>
          <h2 className="display text-3xl font-semibold">Ready when you are</h2>
          <p className="mt-3 max-w-xs leading-7 text-ink/60">Your result will pop up right here. Go ahead—give us a food!</p>
          <div className="mt-8 flex gap-2"><i className="h-2 w-2 rounded-full bg-coral" /><i className="h-2 w-2 rounded-full bg-lime" /><i className="h-2 w-2 rounded-full bg-ink" /></div>
        </div>
      </div>
    );
  }

  const item = content[result];
  return (
    <div className="pop relative mx-auto w-full max-w-md" aria-live="polite">
      <div className={`absolute -right-5 -top-5 h-full w-full rounded-[2.5rem] ${item.color}`} />
      <div className="relative flex min-h-[390px] flex-col items-center justify-center rounded-[2.5rem] border-2 border-ink bg-white p-10 text-center shadow-card">
        <div className={`mb-6 flex h-28 w-28 items-center justify-center rounded-full ${item.color} text-6xl`}>{item.emoji}</div>
        <span className={`rounded-full ${item.color} px-3 py-1 text-xs font-extrabold uppercase tracking-widest`}>{item.tag}</span>
        <h2 className="display mt-4 text-3xl font-semibold">{item.title}</h2>
        <p className="mt-2 text-sm font-bold uppercase tracking-widest text-ink/40">{food.trim()}</p>
        <p className="mt-4 max-w-xs leading-7 text-ink/65">{item.text}</p>
      </div>
    </div>
  );
}
