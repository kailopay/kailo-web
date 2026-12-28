"use client";

import { apiKeyErrorMessage, createApiKey } from "@/lib/kailopay/developer/api-keys";
import { Button } from "@/components/dashboard/ui/button";
import { Input } from "@/components/dashboard/ui/input";
import { Label } from "@/components/dashboard/ui/label";
import { AppModal } from "@/components/dashboard/ui/modals/app-modal";
import {
  Dispatch,
  FormEvent,
  SetStateAction,
  useCallback,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";

function CreateApiKeyModal({
  showCreateApiKeyModal,
  setShowCreateApiKeyModal,
  onApiKeyCreated,
  onSaved,
}: {
  showCreateApiKeyModal: boolean;
  setShowCreateApiKeyModal: Dispatch<SetStateAction<boolean>>;
  onApiKeyCreated?: (secret: string) => void;
  onSaved?: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);

    try {
      const result = await createApiKey(name);
      toast.success("API key created!");
      setShowCreateApiKeyModal(false);
      onSaved?.();
      onApiKeyCreated?.(result.secret);
    } catch (error) {
      toast.error(apiKeyErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppModal
      open={showCreateApiKeyModal}
      onOpenChange={(open) => {
        if (open && !showCreateApiKeyModal) {
          setName("");
          setSaving(false);
        }
        setShowCreateApiKeyModal(open);
      }}
      title="Create API key"
      className="max-w-lg"
      footer={
        <Button type="submit" form="create-api-key-form" disabled={!name.trim()} isLoading={saving}>
          Create API key
        </Button>
      }
    >
      <form id="create-api-key-form" onSubmit={onSubmit} className="space-y-2">
        <Label htmlFor="api-key-name">Name</Label>
        <Input
          id="api-key-name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Production server"
          autoFocus
          autoComplete="off"
        />
        <p className="text-[13px] leading-5 text-neutral-500">
          Use a descriptive name so you can identify this key later.
        </p>
      </form>
    </AppModal>
  );
}

export function useCreateApiKeyModal({
  onApiKeyCreated,
  onSaved,
}: {
  onApiKeyCreated?: (secret: string) => void;
  onSaved?: () => void;
}) {
  const [showCreateApiKeyModal, setShowCreateApiKeyModal] = useState(false);

  const CreateApiKeyModalCallback = useCallback(() => {
    return (
      <CreateApiKeyModal
        showCreateApiKeyModal={showCreateApiKeyModal}
        setShowCreateApiKeyModal={setShowCreateApiKeyModal}
        onApiKeyCreated={onApiKeyCreated}
        onSaved={onSaved}
      />
    );
  }, [showCreateApiKeyModal, onApiKeyCreated, onSaved]);

  return useMemo(
    () => ({
      setShowCreateApiKeyModal,
      CreateApiKeyModal: CreateApiKeyModalCallback,
    }),
    [setShowCreateApiKeyModal, CreateApiKeyModalCallback],
  );
}

/** @deprecated Use useCreateApiKeyModal */
export const useAddEditApiKeyModal = useCreateApiKeyModal;
