"use client";

import { useState, FormEvent, KeyboardEvent } from "react";
import { AUSTIN_TERRITORIES } from "@/data/territories";
import { checkTerritory, type TerritoryResult } from "@/lib/checkTerritory";

const ROUTING_NOTE = "Routing method: ZIP code territory match.";

function ResultCard({
  result,
  onClear,
}: {
  result: TerritoryResult;
  onClear: () => void;
}) {
  if (result.type === "invalid") {
    return (
      <div className="mt-6 w-full rounded-2xl border-2 border-red-300 bg-red-50 p-6 text-center shadow-sm">
        <p className="text-xl font-semibold text-red-800 sm:text-2xl">
          Please enter a valid 5-digit ZIP code.
        </p>
        <p className="mt-3 text-sm text-red-600">{ROUTING_NOTE}</p>
        <button
          type="button"
          onClick={onClear}
          className="mt-5 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100"
        >
          Clear
        </button>
      </div>
    );
  }

  if (result.type === "austin") {
    return (
      <div className="mt-6 w-full rounded-2xl border-2 border-green-400 bg-green-50 p-6 text-center shadow-sm">
        <p className="text-2xl font-bold text-green-800 sm:text-3xl">
          Assign to: Austin
        </p>
        <p className="mt-3 text-sm text-green-700">{ROUTING_NOTE}</p>
        <button
          type="button"
          onClick={onClear}
          className="mt-5 rounded-lg border border-green-400 bg-white px-4 py-2 text-sm font-medium text-green-800 transition hover:bg-green-100"
        >
          Clear
        </button>
      </div>
    );
  }

  return (
    <div className="mt-6 w-full rounded-2xl border-2 border-blue-300 bg-blue-50 p-6 text-center shadow-sm">
      <p className="text-2xl font-bold text-blue-900 sm:text-3xl">
        Assign to: Grand Rapids Rep
      </p>
      <p className="mt-3 text-sm text-blue-700">{ROUTING_NOTE}</p>
      <button
        type="button"
        onClick={onClear}
        className="mt-5 rounded-lg border border-blue-300 bg-white px-4 py-2 text-sm font-medium text-blue-800 transition hover:bg-blue-100"
      >
        Clear
      </button>
    </div>
  );
}

export default function TerritoryChecker() {
  const [zipInput, setZipInput] = useState("");
  const [result, setResult] = useState<TerritoryResult | null>(null);

  function handleCheck() {
    setResult(checkTerritory(zipInput));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    handleCheck();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleCheck();
    }
  }

  function handleClear() {
    setZipInput("");
    setResult(null);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col px-4 py-8 sm:px-6 sm:py-12">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Territory Checker
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Enter the customer ZIP code to see which sales rep should receive the
          appointment.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="mt-8 w-full">
        <label htmlFor="zip-input" className="sr-only">
          Customer ZIP code
        </label>
        <input
          id="zip-input"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={10}
          placeholder="e.g. 49440"
          value={zipInput}
          onChange={(e) => setZipInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full rounded-xl border-2 border-slate-300 bg-white px-5 py-4 text-center text-2xl font-medium tracking-widest text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200 sm:text-3xl"
        />
        <button
          type="submit"
          className="mt-4 w-full rounded-xl bg-slate-900 px-6 py-4 text-lg font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 sm:text-xl"
        >
          Check Territory
        </button>
      </form>

      {result && <ResultCard result={result} onClear={handleClear} />}

      <section className="mt-10 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Austin&apos;s territories
        </h2>
        <ul className="mt-4 space-y-4">
          {AUSTIN_TERRITORIES.map((territory) => (
            <li key={territory.name}>
              <h3 className="font-medium text-slate-800">{territory.name}</h3>
              <p className="mt-1 text-sm text-slate-600">
                {territory.zipCodes.join(", ")}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-slate-500">
          All other valid 5-digit ZIP codes assign to Grand Rapids Rep.
        </p>
      </section>
    </main>
  );
}
