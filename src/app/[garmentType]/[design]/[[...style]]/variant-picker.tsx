"use client";

import { useState } from "react";
import type { ProductPage } from "@/store/product-page";

type Colors = ProductPage["style"]["colors"];

const optionClasses =
  "border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-ink relative flex min-h-12 cursor-pointer items-center justify-center gap-2 border px-4 font-mono text-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-2";

const inputClasses = "absolute inset-0 cursor-pointer opacity-0 disabled:cursor-not-allowed";

export function VariantPicker({ colors }: { colors: Colors }) {
  const [colorName, setColorName] = useState(colors[0]?.name);
  const [sizeName, setSizeName] = useState<string>();

  const color = colors.find(({ name }) => name === colorName);
  if (!color) return <p className="mt-8">Este estilo no está disponible por ahora.</p>;

  const size = color.sizes.find(({ name }) => name === sizeName);

  return (
    <>
      <fieldset className="mt-8">
        <legend className="font-mono text-sm font-bold">Color</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {colors.map(({ name, hex }) => (
            <label key={name} className={optionClasses}>
              <input
                type="radio"
                name="color"
                checked={name === colorName}
                onChange={() => {
                  setColorName(name);
                  setSizeName(undefined);
                }}
                className={inputClasses}
              />
              <span
                aria-hidden
                className="border-charcoal size-4 rounded-full border"
                style={{ backgroundColor: hex }}
              />
              {name}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="font-mono text-sm font-bold">Talla</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {color.sizes.map(({ name, availability }) => {
            const isSoldOut = availability === "sold-out";
            return (
              <label
                key={name}
                className={`${optionClasses} min-w-14 ${isSoldOut ? "border-charcoal text-charcoal border-dashed line-through" : ""}`}
              >
                <input
                  type="radio"
                  name="size"
                  disabled={isSoldOut}
                  checked={name === sizeName}
                  onChange={() => setSizeName(name)}
                  className={inputClasses}
                />
                {name}
                {isSoldOut && <span className="sr-only"> (agotada)</span>}
              </label>
            );
          })}
        </div>
        <p role="status" className="mt-3 min-h-6 text-sm">
          {size?.availability === "low" && (
            <span className="bg-accent px-1 font-bold">Últimas unidades</span>
          )}
        </p>
      </fieldset>
    </>
  );
}
