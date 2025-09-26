import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardMedia } from "@/components/common/Card";
import Badge from "@/components/common/Badge";

export function PackageCard({
  pkg,
}: {
  pkg: { id: string; title: string; slug: string; priceUsd: number; durationDays: number; luxury?: boolean; imageUrl?: string };
}) {
  return (
    <Card interactive>
      <CardMedia>
        <div className="relative h-48 w-full">
          <Image alt={pkg.title} src={pkg.imageUrl || "/next.svg"} fill className="object-cover" />
        </div>
      </CardMedia>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-h6 text-text-primary">{pkg.title}</h3>
          {pkg.luxury && <Badge variant="accent">Luxury</Badge>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-body text-text-secondary mb-4">
          <span>{pkg.durationDays} days</span>
          <span className="font-semibold text-primary">${pkg.priceUsd}</span>
        </div>
        <div>
          <Link href={`/packages/${pkg.slug}`} className="text-primary hover:text-secondary transition-colors duration-200">
            View details →
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}


