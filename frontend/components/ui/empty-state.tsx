import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Emoji } from "@/components/ui/emoji";

type EmptyStateProps = {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
  icon?: LucideIcon;
  illustration?: React.ReactNode;
  emoji?: string;
};

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
  icon: Icon,
  illustration,
  emoji
}: EmptyStateProps) {
  return (
    <section className="cartoon-panel flex min-h-72 flex-col items-center justify-center p-8 text-center">
      {emoji ? (
        <div className="mb-3">
          <Emoji symbol={emoji} size="xl" animate />
        </div>
      ) : null}
      {illustration ? <div className="mb-4">{illustration}</div> : null}
      {!illustration && !emoji && Icon ? <Icon className="mb-4 h-8 w-8 text-moss" aria-hidden="true" /> : null}
      <h2 className="text-base font-semibold text-ink">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-ink/60">{description}</p>
      {actionHref && actionLabel ? (
        <Link href={actionHref} className="mt-5">
          <Button>{actionLabel}</Button>
        </Link>
      ) : null}
    </section>
  );
}
