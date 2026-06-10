import { DocumentUpload } from "@/components/document-upload";
import { PageHeader } from "@/components/ui/page-header";

export default function UploadPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Ingestion"
        title="Upload documents"
        description="Upload PDF, DOCX, TXT, or Markdown files for extraction, chunking, embedding, and searchable storage."
      />
      <DocumentUpload />
    </div>
  );
}
