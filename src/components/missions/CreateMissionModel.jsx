import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { createTask } from "../../service/taskService";
import { Modal } from "../ui/Modal";
import { Chip, Field, btnOutline, btnPrimary, inputClass } from "../ui/Surface";
import { createMissionTypes, getMissionType } from "./missionTypes";

export function CreateMissionModel({ onClose, onCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [reward, setReward] = useState("");
  const [deadline, setDeadline] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!type) {
      toast.add({ description: "Escolha o tipo da missão.", type: "warning" });
      return;
    }

    setSaving(true);

    try {
      await createTask({ title, description, type, reward, deadline });

      toast.add({ description: "Missão criada com sucesso.", type: "success" });

      onCreated?.();
      onClose();
    } catch (error) {
      console.error("Erro ao criar a missão: ", error);

      toast.add({ description: "Erro ao criar a missão.", type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      title="Criar missão"
      subtitle="Preencha os dados para publicar uma nova missão"
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={onClose} className={btnOutline}>
            Cancelar
          </button>

          <button
            type="submit"
            form="create-mission-form"
            disabled={saving}
            className={btnPrimary}
          >
            {saving ? "Criando..." : "Criar missão"}
          </button>
        </>
      }
    >
      <form
        id="create-mission-form"
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <Field label="Título" htmlFor="mission-title">
          <input
            id="mission-title"
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Ex: Seguir perfil no Instagram"
            className={inputClass}
          />
        </Field>

        <Field label="Descrição" htmlFor="mission-description">
          <textarea
            id="mission-description"
            required
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Explique o que o usuário precisa fazer para concluir a missão"
            className={`${inputClass} h-28 resize-none py-3`}
          />
        </Field>

        <div>
          <span className="mb-1.5 block text-xs text-tl-mu">Tipo</span>

          <div className="flex flex-wrap gap-2">
            {createMissionTypes.map((value) => (
              <Chip
                key={value}
                active={type === value}
                onClick={() => setType(value)}
              >
                {getMissionType(value).label}
              </Chip>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Recompensa (R$)" htmlFor="mission-reward">
            <input
              id="mission-reward"
              required
              type="number"
              step="0.01"
              min="0"
              value={reward}
              onChange={(event) => setReward(event.target.value)}
              placeholder="0,00"
              className={inputClass}
            />
          </Field>

          <Field label="Data limite" htmlFor="mission-deadline">
            <input
              id="mission-deadline"
              required
              type="date"
              value={deadline}
              onChange={(event) => setDeadline(event.target.value)}
              className={`${inputClass} scheme-light dark:scheme-dark`}
            />
          </Field>
        </div>
      </form>
    </Modal>
  );
}
