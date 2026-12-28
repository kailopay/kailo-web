"use client";

import { InviteTeammatesForm } from "@/components/dashboard/ui/team/invite-teammates-form";
import { AppModal } from "@/components/dashboard/ui/modals/app-modal";
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useMemo,
  useState,
} from "react";

function InviteMemberModal({
  organizationId,
  showInviteMemberModal,
  setShowInviteMemberModal,
  onInvited,
}: {
  organizationId: string;
  showInviteMemberModal: boolean;
  setShowInviteMemberModal: Dispatch<SetStateAction<boolean>>;
  onInvited?: () => void;
}) {
  return (
    <AppModal
      open={showInviteMemberModal}
      onOpenChange={setShowInviteMemberModal}
      title="Invite teammates"
      description="Invite teammates with different roles and permissions. Invitations will be valid for 14 days."
      className="max-h-[95dvh] overflow-y-auto"
      bodyClassName="p-0"
    >
      <InviteTeammatesForm
        organizationId={organizationId}
        onSuccess={() => {
          setShowInviteMemberModal(false);
          onInvited?.();
        }}
        className="bg-white px-5 py-5"
      />
    </AppModal>
  );
}

export function useInviteMemberModal({
  organizationId,
  onInvited,
}: {
  organizationId: string;
  onInvited?: () => void;
}) {
  const [showInviteMemberModal, setShowInviteMemberModal] = useState(false);

  const InviteMemberModalCallback = useCallback(() => {
    return (
      <InviteMemberModal
        organizationId={organizationId}
        showInviteMemberModal={showInviteMemberModal}
        setShowInviteMemberModal={setShowInviteMemberModal}
        onInvited={onInvited}
      />
    );
  }, [organizationId, showInviteMemberModal, onInvited]);

  return useMemo(
    () => ({
      setShowInviteMemberModal,
      InviteMemberModal: InviteMemberModalCallback,
    }),
    [setShowInviteMemberModal, InviteMemberModalCallback],
  );
}
