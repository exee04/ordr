import { FileText, Download, Paperclip } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import type { Attachment } from "@/lib/types";

interface AttachmentsProps {
  attachments: Attachment[];
}

export function Attachments({ attachments }: AttachmentsProps) {
  return (
    <div className="rounded-lg border border-border bg-surface">
      <div className="border-b border-border px-5 py-3.5">
        <h2 className="text-[13.5px] font-semibold text-foreground">
          Attachments
        </h2>
      </div>

      {attachments.length > 0 ? (
        <ul className="divide-y divide-border">
          {attachments.map((file) => (
            <li key={file.id} className="flex items-center gap-3 px-5 py-3">
              <FileText
                className="h-4 w-4 shrink-0 text-muted-foreground"
                strokeWidth={1.75}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] text-foreground">
                  {file.name}
                </p>
                <p className="font-data text-[11.5px] text-muted-foreground">
                  {file.size}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Download ${file.name}`}
                className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={Paperclip}
          title="No attachments"
          description="Files added to this order will appear here."
        />
      )}
    </div>
  );
}
