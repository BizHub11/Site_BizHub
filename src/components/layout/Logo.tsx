import Image from "next/image";
import Link from "next/link";

/** Logo completo oficial (símbolo + "bizhub" + "business intelligence"), fundo transparente. */
export function Logo() {
  return (
    <Link
      href="/"
      className="block transition-opacity hover:opacity-85"
      aria-label="BizHub Business Intelligence — início"
    >
      <Image
        src="/brand/logo-completo.png"
        alt="BizHub Business Intelligence"
        width={425}
        height={118}
        priority
        className="h-10 w-auto sm:h-11"
      />
    </Link>
  );
}
