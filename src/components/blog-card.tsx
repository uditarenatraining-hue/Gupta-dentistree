import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BlogArticle } from "@/data/blog";
import { getDoctorBySlug } from "@/data/doctors";

export function BlogCard({ article }: { article: BlogArticle }) {
  const author = getDoctorBySlug(article.authorSlug);

  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#123B40]/35 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9F2EF]">
        <Image
          src={article.featuredImage}
          alt={article.featuredImageAlt}
          fill
          quality={92}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3">
          <Badge variant="mint" className="bg-white/95">
            {article.category}
          </Badge>
        </div>
      </div>
      <CardContent className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#526168]">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
              {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>
          <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-[#123B40]">
            <Link href={`/blog/${article.slug}/`} className="hover:underline">
              {article.title}
            </Link>
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#526168]">
            {article.excerpt}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#E9F2EF] pt-4 text-xs">
          <span className="text-[#526168]">
            By <strong className="text-[#243238]">{author?.name || "Gupta's Dentistree"}</strong>
          </span>
          <Link
            href={`/blog/${article.slug}/`}
            className="inline-flex items-center gap-1 font-medium text-[#123B40]"
          >
            Read Article
            <ArrowRight className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
