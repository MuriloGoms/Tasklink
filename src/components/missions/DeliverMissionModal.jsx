import { useState } from "react";
import { Paperclip, X } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { deliverMission } from "../../service/taskService";
import { Modal } from "../ui/Modal";
import { Field, btnOutline, btnPrimary, inputClass } from "../ui/Surface";

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

export function DeliverMissionModal({ mission, onClose, onDelivered }) {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  function handleFile(event) {
    const selected = event.target.files?.[0];
    event.target.value = ""; // permite escolher o mesmo arquivo de novo

    if (!selected) return;

    if (selected.size > MAX_SIZE) {
      toast.add({ description: "O arquivo deve ter até 10 MB.", type: "warning" });
      return;
    }

    setFile(selected);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!file && !message.trim()) {
      toast.add({ description: "Anexe um arquivo ou escreva uma mensagem.", type: "warning" });
      return;
    }

    const data = new FormData();
    data.append("message", message.trim());
    if (file) data.append("file", file);

    setSaving(true);

    try {
      await deliverMission(mission.mission_id, data);
      toast.add({ description: "Missão enviada para análise.", type: "success" });
      onDelivered?.();
      onClose();
    } catch (error) {
      toast.add({ description: error.message, type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      title="Entregar missão"
      subtitle={mission.mission_title}
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={onClose} className={btnOutline}>
            Cancelar
          </button>
          <button type="submit" form="deliver-form" disabled={saving} className={btnPrimary}>
            {saving ? "Enviando..." : "Enviar para análise"}
          </button>
        </>
      }
    >
      <form id="deliver-form" onSubmit={handleSubmit} className="space-y-4">
        {file ? (
          <div className="flex items-center gap-3 rounded-xl border border-tl-bd p-3">
            <Paperclip size={16} />
            <span className="min-w-0 flex-1 truncate text-sm">{file.name}</span>
            <button type="button" onClick={() => setFile(null)} aria-label="Remover arquivo" className="cursor-pointer text-tl-mu hover:text-tl-tx">
              <X size={16} />
            </button>
          </div>
        ) : (
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-tl-bd px-4 py-8 text-center transition hover:border-tl-tx focus-within:border-tl-tx">
            <Paperclip size={20} />
            <span className="text-sm font-medium">Anexar foto ou arquivo</span>
            <span className="text-xs text-tl-mu">JPG, PNG, WEBP ou PDF, até 10 MB</span>
            <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={handleFile} className="sr-only" />
          </label>
        )}

        <Field label="Mensagem" htmlFor="delivery-message">
          <textarea
            id="delivery-message"
            value={message}
            maxLength={1000}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Conte o que você fez"
            className={`${inputClass} h-28 resize-none py-3`}
          />
        </Field>
      </form>
    </Modal>
  );
}
