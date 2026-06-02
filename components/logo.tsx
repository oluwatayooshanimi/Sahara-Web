import Link from "next/link";
import { publicImages } from "@/data/site";

export function Logo({ light = false, accent = false }: { light?: boolean; accent?: boolean }) {
  return (
    <Link href="/" className="focus-ring inline-flex rounded-sm" aria-label="Sahara Group home">
      <img src={publicImages.logo} alt="Sahara Group" width="176" height="48" className={`h-auto w-36 sm:w-44 ${accent ? "logo-accent" : light ? "" : "brightness-0"}`} />
    </Link>
  );
}
