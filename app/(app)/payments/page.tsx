"use client";

import { useChama } from "@/features/chamas/ChamaContext";
import { useMemberRoles } from "@/features/roles/useMemberRoles";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Alert } from "@/components/ui/Alert";
import { ConnectionForm } from "@/features/payments/ConnectionForm";
import { ConnectionsList } from "@/features/payments/ConnectionsList";

export default function PaymentsPage() {
  const { activeChamaId } = useChama();
  const { capabilities } = useMemberRoles(activeChamaId);
  const { canManagePaymentConnections } = capabilities;

  return (
    <div>
      <PageHeader
        title="Payments"
        description="Configure and validate this Chama's supported payment-provider connections."
      />

      <Alert tone="info" className="mb-6" title="Payment collection is not available yet">
        The Go API can manage provider connections, but it does not yet initiate member payments or
        process payment callbacks.
      </Alert>

      {canManagePaymentConnections ? (
        <>
          <Card title="Add a payment provider" className="mb-6">
            <ConnectionForm />
          </Card>
          <Card
            title="Payment connections"
            description="Credentials are stored encrypted and never shown again."
          >
            <ConnectionsList />
          </Card>
        </>
      ) : (
        <Alert tone="info" className="mb-6">
          Your current role cannot manage payment-provider connections.
        </Alert>
      )}
    </div>
  );
}