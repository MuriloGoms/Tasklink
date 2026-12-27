import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { abandonMission } from "../../service/taskService";
import { formatDateSafe, formatReais } from "../home/format";
import { Modal } from "../ui/Modal";
import { Tag, btnOutline, btnPrimary } from "../ui/Surface";
import { getMissionType, missionStatuses } from "./missionTypes";

export function MissionDetailsModal({ mission, onClose, onDeliver, onAbandoned }) {
  const [confirming, setConfirming] = useState(false);
  const [saving, setSaving] = useState(false);

  const canAct = mission.role === "participant" && mission.mission_status === "IN_PROGRESS";
  const status = missionStatuses[mission.mission_status]?.label
    ?? (mission.mission_status === "OPEN" ? "Aberta" : mission.mission_status);

  async function handleAbandon() {
    setSaving(true);

    try {
      await abandonMission(mission.mission_id);
      toast.add({ description: "Você desistiu da missão.", type: "success" });
      onAbandoned?.();
      onClose();
    } catch (error) {
      toast.add({ description: error.message, type: "error" });
      setSaving(false);
    }
  }

  let footer;

  if (canAct && confirming) {
    footer = (
      <>
        <p className="mr-auto self-center text-sm">Desistir desta missão?</p>
        <button type="button" onClick={() => setConfirming(false)} className={btnOutline}>
          Voltar
        </button>
        <button type="button" disabled={saving} onClick={handleAbandon} className={btnPrimary}>
          {saving ? "Saindo..." : "Sim, desistir"}
        </button>
      </>
    );
  } else if (canAct) {
    footer = (
      <>
        <button type="button" onClick={() => setConfirming(true)} className={btnOutline}>
          Desistir da missão
        </button>
        <button type="button" onClick={onDeliver} className={btnPrimary}>
          Entregar
        </button>
      </>
    );
  }

  return (
    <Modal title={mission.mission_title} onClose={onClose} footer={footer}>
      <p className="whitespace-pre-wrap wrap-break-words text-sm">{mission.mission_description}</p>

      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <Info label="Recompensa">{formatReais(mission.mission_reward)}</Info>
        <Info label="Entregar até">{formatDateSafe(mission.mission_deadline)}</Info>
        <Info label="Tipo">{getMissionType(mission.mission_type).label}</Info>
        <Info label="Status"><Tag>{status}</Tag></Info>
      </dl>

      {mission.review_message && (
        <p className="mt-5 rounded-xl bg-tl-bg p-3 text-sm">
          Resposta do criador: {mission.review_message}
        </p>
      )}
    </Modal>
  );
}

function Info({ label, children }) {
  return (
    <div>
      <dt className="text-xs text-tl-mu">{label}</dt>
      <dd className="mt-1 font-medium">{children}</dd>
    </div>
  );
}
