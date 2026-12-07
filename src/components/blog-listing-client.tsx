"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { BlogCard } from "@/components/blog-card";
import type { BlogArticle } from "@/data/blog";
import { cn } from "@/lib/utils";

export function BlogListingClient({ articles }: { articles: BlogArticle[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ["All", ...unique];
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const catMatch = category === "All" || article.category === category;
      const textMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [articles, category, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                category === cat
                  ? "border-[#123B40] bg-[#123B40] text-white"
                  : "border-[#DCE5E2] bg-white text-[#526168] hover:border-[#123B40]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526168]" aria-hidden="true" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dental topics..."
            aria-label="Search blog articles"
            className="pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#DCE5E2] bg-white p-10 text-center">
          <p className="font-serif text-xl text-[#123B40]">No articles matched &ldquo;{query}&rdquo;</p>
          <p className="mt-2 text-sm text-[#526168]">
            Try clearing your search or selecting a different dental topic above.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <BlogCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
