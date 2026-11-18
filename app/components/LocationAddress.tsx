import { PRACTICE_LOCATION } from "@/lib/location";

type LocationAddressProps = {
  variant?: "inline" | "footer";
};

export default function LocationAddress({
  variant = "inline",
}: LocationAddressProps) {
  const location = PRACTICE_LOCATION;

  if (variant === "footer") {
    return (
      <div className="space-y-1">
        <p className="text-[#3F342C]/80 text-sm font-light">{location.street}</p>
        <p className="text-[#3F342C]/80 text-sm font-light">
          {location.postalCode} {location.city}
        </p>
      </div>
    );
  }

  return <span>{location.full}</span>;
}
