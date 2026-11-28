"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { ShoppingBag, Check, Plus, Minus, MessageCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { productMessage, whatsappLink } from "@/lib/whatsapp";
import { useOrder } from "@/components/order/OrderProvider";
import ProductVisual from "./ProductVisual";
import CategoryBadge from "./CategoryBadge";

export default function ProductCard({
  product,
  controlsOnly = false,
  headingLevel = 3,
}: {
  product: Product;
  controlsOnly?: boolean;
  headingLevel?: 2 | 3;
}) {
  const [option, setOption] = useState(product.options?.[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");
  const [added, setAdded] = useState(false);
  const selectId = useId();
  const { addItem } = useOrder();
  const Heading = headingLevel === 2 ? "h2" : "h3";
  function resetFeedback() {
    setFeedback("");
    setAdded(false);
  }
  function add() {
    const count = addItem(product.id, option, quantity);
    setAdded(count > 0);
    setFeedback(
      count === quantity
        ? quantity + " adet listeye eklendi."
        : count > 0
          ? count +
            " adet eklendi. Ambalaj başına en fazla 99 adet seçebilirsiniz."
          : "Bu ambalaj için 99 adet sınırına ulaştınız.",
    );
  }
  return (
    <article className="product-card group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--color-saman)] bg-white">
      {!controlsOnly && (
        <Link
          href={`/urunler/${encodeURIComponent(product.id)}`}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block overflow-hidden"
        >
          <ProductVisual
            category={product.category}
            name={product.name}
            image={product.image}
          />
          {product.featured && (
            <span className="absolute left-3 top-3 rounded-full border border-white bg-white/90 px-3 py-1 text-xs font-bold text-[var(--color-zeytun)]">
              Özel seçki
            </span>
          )}
        </Link>
      )}
      <div
        className={`flex grow flex-col ${controlsOnly ? "p-5 sm:p-6" : "p-4 lg:p-5"}`}
      >
        {!controlsOnly && (
          <>
            <div className="mb-3">
              <CategoryBadge category={product.category} />
            </div>
            <Heading className="mb-2 font-[family-name:var(--font-playfair-display)] text-xl font-medium leading-snug">
              <Link
                href={`/urunler/${encodeURIComponent(product.id)}`}
                className="hover:text-[var(--color-zeytun)]"
              >
                {product.name}
              </Link>
            </Heading>
            <p className="mb-5 grow text-sm leading-relaxed text-[#697266]">
              {product.description}
            </p>
          </>
        )}
        <div className="mb-4 flex flex-wrap items-end gap-3">
          {product.options?.length ? (
            <div className="min-w-0 flex-1">
              <label
                htmlFor={selectId}
                className="mb-2 block text-sm font-semibold"
              >
                Ambalaj
              </label>
              <select
                id={selectId}
                value={option}
                onChange={(event) => {
                  setOption(event.target.value);
                  resetFeedback();
                }}
                className="min-h-11 w-full rounded-lg border border-[var(--color-saman)] bg-white py-2 pl-3 text-sm"
              >
                {product.options.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <span className="mr-auto self-center text-sm text-[#697266]">
              Adet seçin
            </span>
          )}
          <div>
            <span
              id={selectId + "-quantity"}
              className="mb-2 block text-sm font-semibold"
            >
              Adet
            </span>
            <div
              role="group"
              aria-labelledby={selectId + "-quantity"}
              className="flex min-h-11 items-center rounded-lg border border-[var(--color-saman)]"
            >
              <button
                type="button"
                disabled={quantity === 1}
                aria-label={`${product.name} adet azalt`}
                onClick={() => {
                  setQuantity((value) => value - 1);
                  resetFeedback();
                }}
                className="p-3 disabled:opacity-30"
              >
                <Minus size={14} />
              </button>
              <output
                className="min-w-5 text-center text-sm"
                aria-label="Seçilen adet"
              >
                {quantity}
              </output>
              <button
                type="button"
                disabled={quantity === 99}
                aria-label={`${product.name} adet artır`}
                onClick={() => {
                  setQuantity((value) => value + 1);
                  resetFeedback();
                }}
                className="p-3 disabled:opacity-30"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={add}
          className={`flex min-h-12 items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-bold transition-colors ${added ? "bg-[#eaf1e4] text-[var(--color-zeytun)]" : "bg-[var(--color-zeytun)] text-white hover:bg-[#233b2d]"}`}
        >
          {added ? <Check size={17} /> : <ShoppingBag size={17} />}
          {added ? "Eklendi · tekrar ekle" : "Sipariş listeme ekle"}
        </button>
        <a
          href={whatsappLink(productMessage(product.name, option, quantity))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${product.name} için WhatsApp’tan fiyat sor`}
          className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-[var(--color-zeytun)] hover:bg-[#f4f7f0]"
        >
          <MessageCircle size={16} /> WhatsApp’tan fiyat sor
        </a>
        <p
          role="status"
          className="mt-1 min-h-5 text-center text-xs leading-relaxed text-[var(--color-zeytun)]"
        >
          {feedback}
          {added && (
            <>
              {" "}
              <Link href="/siparis" className="font-bold underline">
                Listemi gör
              </Link>
            </>
          )}
        </p>
      </div>
    </article>
  );
}
