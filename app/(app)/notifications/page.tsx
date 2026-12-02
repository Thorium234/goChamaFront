import { PageHeader } from "@/components/layout/PageHeader";
import { Alert } from "@/components/ui/Alert";

export default function NotificationsPage() {
  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Updates tied to your Chama activity."
      />
      <Alert tone="info" title="Notifications are not available in the Go API yet">
        This version does not expose notification delivery or an inbox. Your financial and
        membership records remain available in their respective sections.
      </Alert>
    </div>
  );
}
