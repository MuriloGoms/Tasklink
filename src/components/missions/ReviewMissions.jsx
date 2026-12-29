import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { reviewMission } from "../../service/taskService";
import { API_URL } from "../../service/api";
import { formatReais } from "../home/format";
import { btnOutline, btnPrimary, inputClass } from "../ui/Surface";

// Entregas que o criador precisa analisar
export function ReviewMissions({ missions, onReviewed }) {
  if (missions.length === 0) return null;

  return (
    <section className="rounded-2xl border border-tl-tx bg-tl-sf p-5">
      <h2 className="mb-1 font-semibold">
        Aguardando sua análise ({missions.length})
      </h2>
      <div className="divide-y divide-tl-bd">
        {missions.map((mission) => (
          <ReviewItem
            key={mission.mission_id}
            mission={mission}
            onReviewed={onReviewed}
          />
        ))}
      </div>
    </section>
  );
}

function ReviewItem({ mission, onReviewed }) {
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const inputId = `review-${mission.mission_id}`;

  async function send(decision) {
    if (decision === "reject" && !message.trim()) {
      toast.add({
        description: "Explique o motivo da recusa.",
        type: "warning",
      });
      return;
    }

    setSaving(true);

    try {
      await reviewMission(mission.mission_id, {
        decision,
        message: message.trim(),
      });
      toast.add({
        description:
          decision === "approve" ? "Entrega aceita." : "Entrega recusada.",
        type: "success",
      });
      onReviewed?.();
    } catch (error) {
      toast.add({ description: error.message, type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <article className="space-y-3 py-4 last:pb-0">
      <header className="flex justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">{mission.mission_title}</h3>
          <p className="text-xs text-tl-mu">
            Enviada por {mission.delivery_user_name ?? "usuário"}
          </p>
        </div>
        <p className="text-sm font-semibold">
          {formatReais(mission.mission_reward)}
        </p>
      </header>

      {mission.delivery_message && (
        <p className="whitespace-pre-wrap wrap-break-words rounded-xl bg-tl-bg p-3 text-sm">
          {mission.delivery_message}
        </p>
      )}

      {mission.delivery_file_url ? (
        <a
          href={`${API_URL}${mission.delivery_file_url}`}
          target="_blank"
          rel="noreferrer"
          className="block text-sm font-medium underline"
        >
          {mission.delivery_file_url.endsWith(".pdf") ? (
            "Abrir PDF anexado"
          ) : (
            <img
              src={`${API_URL}${mission.delivery_file_url}`}
              alt="Anexo da entrega"
              className="max-h-64 rounded-xl border border-tl-bd"
            />
          )}
        </a>
      ) : (
        <p className="text-xs text-tl-mu">Entrega sem anexo</p>
      )}

      <label htmlFor={inputId} className="block text-xs text-tl-mu">
        Mensagem para o usuário (obrigatória na recusa)
      </label>
      <textarea
        id={inputId}
        value={message}
        maxLength={500}
        onChange={(event) => setMessage(event.target.value)}
        className={`${inputClass} h-20 resize-none py-3`}
      />

      <div className="flex justify-end gap-3">
        <button
          type="button"
          disabled={saving}
          onClick={() => send("reject")}
          className={btnOutline}
        >
          Recusar
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={() => send("approve")}
          className={btnPrimary}
        >
          Aceitar entrega
        </button>
      </div>
    </article>
  );
}
