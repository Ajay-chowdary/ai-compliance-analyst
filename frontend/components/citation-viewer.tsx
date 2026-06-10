import { BookOpen } from "lucide-react";
import { Citation } from "@/lib/api";
import { Emoji } from "@/components/ui/emoji";

type CitationViewerProps = {
  citations: Citation[];
};

export function CitationViewer({ citations }: CitationViewerProps) {
  if (!citations.length) {
    return (
      <p className="flex items-center gap-2 text-sm text-ink/60">
        <Emoji symbol="📭" size="sm" decorative />
        No citations returned.
      </p>
    );
  }

  return (
    <div className="grid gap-3">
      {citations.map((citation, index) => (
        <article
          key={`${citation.document}-${citation.chunk_id ?? index}`}
          className="rounded-lg border border-line bg-gradient-to-br from-sand/40 to-paper p-4 shadow-card"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-olive/30 bg-olive/15">
                <BookOpen className="h-4 w-4 text-olive" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold">{citation.document}</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-amber/30 bg-amber/15 px-2.5 py-0.5 text-xs font-semibold text-amber">
              <Emoji symbol="📄" size="sm" decorative />
              {citation.page ? `Page ${citation.page}` : "Page unknown"}
            </span>
          </div>
          <blockquote className="border-l-2 border-moss/40 pl-3 text-sm leading-6 text-ink/75">
            &ldquo;{citation.quote}&rdquo;
          </blockquote>
          {citation.chunk_id ? (
            <p className="mt-2 flex items-center gap-1 text-xs text-ink/45">
              <Emoji symbol="🧩" size="sm" decorative />
              Chunk {citation.chunk_id.slice(0, 8)}
            </p>
          ) : null}
        </article>
      ))}
    </div>
  );
}
