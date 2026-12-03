import Image from "next/image";
import Link from "next/link";

/** The registered TECH Codence logo. On dark backgrounds the mark is paired with white lettering. */
export default function Logo({ light = false, href = "/" }: { light?: boolean; href?: string }) {
  return (
    <Link href={href} className="flex shrink-0 items-center gap-2.5" aria-label="TECH Codence">
      {light ? (
        <>
          <Image src="/logo-mark.png" alt="" width={894} height={774} className="h-10 w-auto rounded-lg bg-white p-1.5" />
          <span className="whitespace-nowrap font-display text-xl tracking-tight text-white">
            <span className="font-extrabold">TECH</span> <span className="font-semibold">Codence</span>
            <sup className="text-[10px]">®</sup>
          </span>
        </>
      ) : (
        <Image src="/logo-full.webp" alt="TECH Codence" width={2000} height={395} preload className="h-8 w-auto sm:h-9" />
      )}
    </Link>
  );
}
