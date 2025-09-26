import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardMedia } from "../common/Card";
import Badge from "../common/Badge";

export function DestinationCard({
  destination,
}: {
  destination: { id: string; name: string; slug: string; country?: string; imageUrl?: string };
}) {
  return (
    <Card interactive>
      <CardMedia>
        <div className="relative h-48 w-full">
          <Image
            alt={destination.name}
            src={destination.imageUrl || "/next.svg"}
            fill
            className="object-cover"
          />
        </div>
      </CardMedia>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-h6 text-text-primary">{destination.name}</h3>
          {destination.country && <Badge variant="accent">{destination.country}</Badge>}
        </div>
      </CardHeader>
      <CardContent>
        <Link href={`/destinations/${destination.slug}`} className="text-primary hover:text-secondary transition-colors duration-200">
          Explore →
        </Link>
      </CardContent>
    </Card>
  );
}


