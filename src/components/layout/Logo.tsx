import Image from "next/image";
import Link from "next/link";

export function Logo({ compacto = false }: { compacto?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="BizHub Business Intelligence — início">
      <Image
        src="/brand/simbolo-laranja.png"
        alt=""
        width={36}
        height={36}
        priority
        className="transition-transform duration-500 group-hover:rotate-[60deg]"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.55rem] font-extrabold tracking-tight text-gradient-brand">bizhub</span>
        {!compacto && (
          <span className="mt-0.5 text-[0.62rem] font-medium tracking-[0.08em] text-muted">
            business intelligence
          </span>
        )}
      </span>
    </Link>
  );
}
