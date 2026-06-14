import Link from "next/link";
import Image from "next/image";
import { Users, BedDouble } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { AmenityList } from "@/components/rooms/amenity-list";
import type { Room } from "@/types";
import { formatBRL } from "@/lib/utils";

export function RoomCard({ room }: { room: Room }) {
  return (
    <Card className="group gap-0 overflow-hidden pt-0 transition-shadow hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {room.image ? (
          <Image
            src={room.image}
            alt={`Foto do ${room.name}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <PlaceholderImage
            label={room.name}
            icon={BedDouble}
            gradient={room.accent}
            rounded="rounded-none"
            className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        <Badge
          variant="accent"
          className="absolute top-3 left-3 bg-background/90 backdrop-blur"
        >
          <Users className="size-3" /> até {room.capacity}
        </Badge>
      </div>

      <CardHeader className="pt-5">
        <CardTitle>{room.name}</CardTitle>
        <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
          <BedDouble className="size-4 text-primary" />
          {room.beds}
        </p>
        <p className="text-sm text-muted-foreground">{room.shortDescription}</p>
      </CardHeader>

      <CardContent className="pt-4">
        <AmenityList keys={room.amenities} />
      </CardContent>

      <CardFooter className="mt-auto flex items-center justify-between gap-3 pt-5">
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground">A partir de</span>
          <span className="font-serif text-lg font-semibold text-foreground">
            {room.priceFrom !== null ? (
              <>
                {formatBRL(room.priceFrom)}
                <span className="text-xs font-normal text-muted-foreground">
                  {" "}
                  / diária
                </span>
              </>
            ) : (
              "R$ --"
            )}
          </span>
        </div>
        <Button asChild variant="accent">
          <Link href={`/reservas?room=${room.id}`}>Reservar</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
