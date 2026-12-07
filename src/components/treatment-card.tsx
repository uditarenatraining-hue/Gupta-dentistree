import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Treatment } from "@/data/treatments";

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#123B40]/35 hover:shadow-[0_12px_28px_rgba(18,59,64,0.08)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9F2EF]">
        <Image
          src={treatment.image}
          alt={treatment.imageAlt}
          fill
          quality={92}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <Badge variant="mint" className="bg-white/95 backdrop-blur-xs">
            {treatment.category}
          </Badge>
          {!treatment.confirmedByClinic && (
            <Badge variant="warning">Pending Confirmation</Badge>
          )}
        </div>
      </div>
      <CardContent className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#123B40]">
            {treatment.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#526168]">
            {treatment.shortDescription}
          </p>
        </div>
        <div className="mt-5 pt-4 border-t border-[#E9F2EF]">
          <Link
            href={`/treatments/${treatment.slug}/`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123B40] transition-colors group-hover:text-[#0D2D31]"
          >
            Learn More
            <ArrowRight className="h-4 w-4 text-[#C6A77A] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
