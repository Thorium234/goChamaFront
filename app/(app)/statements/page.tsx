import { PageHeader } from "@/components/layout/PageHeader";
import { Alert } from "@/components/ui/Alert";

export default function StatementsPage() {
  return (
    <div>
      <PageHeader
        title="Statements"
        description="Downloadable financial statements."
      />
      <Alert tone="info" title="PDF statements are not available in the Go API yet">
        The Go service does not currently generate downloadable statements. You can review
        supported ledger and audit records from their respective pages.
      </Alert>
    </div>
  );
}