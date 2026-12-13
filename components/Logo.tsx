import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/brand/primary_logo.png"
        alt="Syncwave"
        width={234}
        height={28}
        className="h-7 w-auto"
        priority
      />
    </Link>
  );
}
