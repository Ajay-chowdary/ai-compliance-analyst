"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, FileText, RefreshCw, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Emoji } from "@/components/ui/emoji";
import { EmojiChip } from "@/components/ui/emoji-chip";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorBanner } from "@/components/ui/error-banner";
import { IngestionPipeline } from "@/components/ui/illustrations";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { DocumentItem, listDocuments, uploadDocument } from "@/lib/api";

const ACCEPTED_TYPES = [".pdf", ".docx", ".txt", ".md", ".markdown"];

const FILE_CHIPS = [
  { emoji: "📄", label: "PDF", tint: "coral" as const },
  { emoji: "📝", label: "DOCX", tint: "moss" as const },
  { emoji: "📃", label: "TXT", tint: "sage" as const },
  { emoji: "✳️", label: "MD", tint: "sunshine" as const }
];

export function DocumentUpload() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [isUploading, setUploading] = useState(false);
  const [isLoadingDocs, setLoadingDocs] = useState(true);
  const [isDragging, setDragging] = useState(false);
  const [result, setResult] = useState<DocumentItem | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadDocuments = useCallback(async () => {
    setLoadingDocs(true);
    setError(null);
    try {
      setDocuments(await listDocuments());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load documents");
    } finally {
      setLoadingDocs(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  function validateFile(selected: File | null): string | null {
    if (!selected) return "Choose a file to upload.";
    const suffix = selected.name.slice(selected.name.lastIndexOf(".")).toLowerCase();
    if (!ACCEPTED_TYPES.includes(suffix)) {
      return `Unsupported file type. Accepted: ${ACCEPTED_TYPES.join(", ")}`;
    }
    return null;
  }

  async function handleUpload(selected: File) {
    const validationError = validateFile(selected);
    if (validationError) {
      setError(validationError);
      return;
    }

    setUploading(true);
    setError(null);
    setResult(null);

    try {
      const uploaded = await uploadDocument(selected);
      setResult(uploaded);
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
      await loadDocuments();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) return;
    await handleUpload(file);
  }

  function onDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    const dropped = event.dataTransfer.files?.[0] ?? null;
    if (dropped) {
      setFile(dropped);
      void handleUpload(dropped);
    }
  }

  return (
    <div className="grid gap-5">
      <IngestionPipeline />

      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <Card className="bg-gradient-to-br from-peach/10 to-white">
          <form onSubmit={onSubmit} className="grid gap-4">
            <div
              className={`rounded-lg border-2 border-dashed p-8 text-center transition ${
                isDragging
                  ? "border-moss bg-gradient-to-br from-peach/40 to-sage/20 shadow-colorful"
                  : "border-line bg-paper hover:border-peach/60"
              }`}
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-peach/50 bg-peach/30">
                <Emoji symbol={isDragging ? "📤" : "📁"} size="xl" animate={isDragging} decorative />
              </div>
              <p className="mt-4 text-sm font-semibold">Drop a document here</p>
              <p className="mt-1 text-xs text-ink/60">or browse from your device</p>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {FILE_CHIPS.map((chip) => (
                  <EmojiChip key={chip.label} emoji={chip.emoji} label={chip.label} tint={chip.tint} />
                ))}
              </div>

              <label className="focus-ring mt-5 inline-flex cursor-pointer rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold shadow-card hover:bg-paper">
                Browse files
                <input
                  ref={inputRef}
                  id="document"
                  className="sr-only"
                  type="file"
                  accept={ACCEPTED_TYPES.join(",")}
                  onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                />
              </label>
              {file ? (
                <p className="mt-3 flex items-center justify-center gap-2 text-sm text-ink/70">
                  <Emoji symbol="📄" size="sm" decorative />
                  {file.name}
                </p>
              ) : null}
            </div>

            <Button type="submit" isLoading={isUploading} disabled={!file}>
              <Upload className="h-4 w-4" />
              {isUploading ? "Uploading and ingesting" : "Upload and ingest"}
            </Button>

            {result ? (
              <div className="flex items-start gap-3 rounded-lg border border-sage/40 bg-gradient-to-r from-sage/20 to-moss/10 px-4 py-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-moss" aria-hidden="true" />
                <p className="text-sm leading-6 text-moss">
                  <Emoji symbol="✅" size="sm" decorative /> Uploaded{" "}
                  <span className="font-semibold">{result.filename}</span> and created{" "}
                  <span className="font-semibold">{result.chunks_created}</span> searchable chunks.
                </p>
              </div>
            ) : null}

            {error ? <ErrorBanner message={error} onRetry={loadDocuments} /> : null}
          </form>
        </Card>

        <Card className="bg-gradient-to-br from-sage/10 to-white">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold">
                <Emoji symbol="📚" size="md" decorative />
                Uploaded documents
              </h2>
              <p className="mt-1 text-sm text-ink/60">Available for retrieval and scoped Q&A.</p>
            </div>
            <Button variant="secondary" className="h-9 px-3" onClick={loadDocuments} isLoading={isLoadingDocs}>
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>

          {isLoadingDocs ? (
            <LoadingSkeleton rows={5} />
          ) : documents.length ? (
            <ul className="grid gap-3">
              {documents.map((document) => (
                <li
                  key={document.id}
                  className="flex items-start gap-3 rounded-lg border border-line bg-paper p-4 transition hover:border-sage/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-moss/20 bg-moss/10">
                    <FileText className="h-5 w-5 text-moss" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-medium">{document.filename}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-olive">{document.file_type}</p>
                    <p className="mt-1 text-sm text-ink/60">
                      <Emoji symbol="🧩" size="sm" decorative /> {document.chunks_created} chunks indexed
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              emoji="📭"
              title="No documents yet"
              description="Upload your first contract or policy to start chunking, embedding, and retrieval."
            />
          )}
        </Card>
      </div>
    </div>
  );
}
