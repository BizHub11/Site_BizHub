import Link from "next/link";
import type { ComponentProps } from "react";

export function Campo({
  label,
  erro,
  id,
  textarea,
  ...props
}: { label: string; erro?: string; id: string; textarea?: boolean } & ComponentProps<"input"> &
  ComponentProps<"textarea">) {
  const cls = `w-full rounded-xl border bg-navy-900/70 px-4 py-3 text-ink placeholder:text-navy-600 outline-none transition-colors focus:border-brand ${
    erro ? "border-red-400/80" : "border-navy-700"
  }`;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {textarea ? (
        <textarea id={id} name={id} rows={4} className={cls} aria-invalid={!!erro} {...(props as ComponentProps<"textarea">)} />
      ) : (
        <input id={id} name={id} className={cls} aria-invalid={!!erro} {...(props as ComponentProps<"input">)} />
      )}
      {erro && <p className="mt-1.5 text-sm text-red-300">{erro}</p>}
    </div>
  );
}

export function ConsentCheckbox({
  checked,
  onChange,
  erro,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  erro?: string;
}) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#F07A12]"
        />
        <span>
          Concordo com a{" "}
          <Link href="/privacidade" target="_blank" className="text-brand underline-offset-2 hover:underline">
            política de privacidade
          </Link>{" "}
          e autorizo o contato da BizHub sobre minha solicitação.
        </span>
      </label>
      {erro && <p className="mt-1.5 text-sm text-red-300">{erro}</p>}
    </div>
  );
}

export function ErroEnvio({ whatsapp }: { whatsapp: string }) {
  return (
    <div role="alert" className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200">
      Não conseguimos enviar agora. Seus dados continuam aqui: tente de novo ou{" "}
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline">
        fale com a gente no WhatsApp
      </a>
      .
    </div>
  );
}
