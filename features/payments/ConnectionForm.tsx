"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Field";
import { Alert } from "@/components/ui/Alert";
import { useChama } from "@/features/chamas/ChamaContext";
import { useMutation } from "@/lib/query/hooks";
import { createPaymentConnection } from "@/lib/api/payments";
import { getErrorMessage, toApiError } from "@/lib/api/errors";
import type { PaymentEnvironment } from "@/types/api";

export function ConnectionForm() {
  const { activeChamaId } = useChama();
  const chamaId = activeChamaId;

  const [environment, setEnvironment] = useState<PaymentEnvironment>("SANDBOX");

  const [consumerKey, setConsumerKey] = useState("");
  const [consumerSecret, setConsumerSecret] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [passkey, setPasskey] = useState("");

  const { mutate, isPending, error, reset } = useMutation(
    async () => {
      if (!chamaId) throw new Error("No active Chama");
      return createPaymentConnection(chamaId, {
        provider_code: "DARAJA",
        environment,
        credentials: {
          consumer_key: consumerKey.trim(),
          consumer_secret: consumerSecret.trim(),
          short_code: shortCode.trim(),
          passkey: passkey.trim(),
        },
      });
    },
    { invalidates: chamaId ? [`${chamaId}:payment-connections`] : [] }
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending || !chamaId) return;
    const result = await mutate();
    if (result) {
      reset();
      setConsumerKey("");
      setConsumerSecret("");
      setShortCode("");
      setPasskey("");
    }
  }

  const secretInputProps = {
    autoComplete: "new-password" as const,
    className: "pr-0",
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {error ? (
        <Alert title="Could not add the payment connection">
          {getErrorMessage(toApiError(error))}
        </Alert>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Provider</span>
          <div className="flex h-10 items-center rounded-md border border-zinc-700 bg-zinc-900 px-3 text-sm text-zinc-100">
            Daraja (Safaricom M-Pesa)
          </div>
        </div>
        <Select
          label="Environment"
          value={environment}
          onChange={(event) => setEnvironment(event.target.value as PaymentEnvironment)}
        >
          <option value="SANDBOX">Sandbox (test)</option>
          <option value="PRODUCTION">Production (provider credentials)</option>
        </Select>
      </div>

      <Input
        label="Consumer key"
        required
        type="password"
        value={consumerKey}
        onChange={(event) => setConsumerKey(event.target.value)}
        {...secretInputProps}
      />
      <Input
        label="Consumer secret"
        required
        type="password"
        value={consumerSecret}
        onChange={(event) => setConsumerSecret(event.target.value)}
        {...secretInputProps}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Short code (paybill)"
          required
          value={shortCode}
          onChange={(event) => setShortCode(event.target.value)}
        />
        <Input
          label="Passkey"
          required
          type="password"
          value={passkey}
          onChange={(event) => setPasskey(event.target.value)}
          {...secretInputProps}
        />
      </div>

      <p className="text-xs text-zinc-500">
        These Daraja credentials are stored encrypted on the backend and are never shown again.
        Only the account identifier remains visible.
      </p>
      <Button type="submit" loading={isPending}>
        Add connection
      </Button>
    </form>
  );
}