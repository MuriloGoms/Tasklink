import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { Modal } from "../ui/Modal";
import { Chip, Field, btnOutline, btnPrimary, inputClass } from "../ui/Surface";
import { formatReais } from "../home/format";

const quickAmounts = [10, 25];

export function PixModal({ balance = 0, onClose }) {
  const [amount, setAmount] = useState("");
  const [pixKey, setPixKey] = useState("CPF · ***.123.456-**");

  const value = Number(amount.replace(",", ".")) || 0;
  const invalid = value <= 0 || value > balance;

  function handleSubmit(event) {
    event.preventDefault();

    if (invalid) return;

    // TODO: chamar a API de saque quando ela existir
    toast.add({
      title: "Saque solicitado",
      description: `${formatReais(value)} via PIX`,
      type: "success",
    });

    onClose();
  }

  return (
    <Modal
      title="Sacar via PIX"
      subtitle="Saque rápido, seguro e sem taxas."
      widthClass="max-w-md"
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={onClose} className={btnOutline}>
            Cancelar
          </button>

          <button
            type="submit"
            form="pix-form"
            disabled={invalid}
            className={btnPrimary}
          >
            Confirmar saque
          </button>
        </>
      }
    >
      <div className="mb-4 rounded-xl border border-tl-bd bg-tl-bg p-4">
        <p className="text-xs text-tl-mu">Saldo disponível</p>
        <p className="mt-1 text-3xl font-bold">{formatReais(balance)}</p>
      </div>

      <form id="pix-form" onSubmit={handleSubmit} className="space-y-4">
        <Field label="Valor do saque" htmlFor="pix-amount">
          <input
            id="pix-amount"
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="0,00"
            className={inputClass}
          />
        </Field>

        <div className="flex gap-2">
          {quickAmounts.map((quick) => (
            <Chip key={quick} onClick={() => setAmount(String(quick))}>
              R$ {quick}
            </Chip>
          ))}

          <Chip onClick={() => setAmount(String(balance).replace(".", ","))}>
            Tudo
          </Chip>
        </div>

        {value > balance && (
          <p className="text-xs text-tl-tx underline">
            O valor é maior que o seu saldo disponível.
          </p>
        )}

        <Field label="Chave PIX" htmlFor="pix-key">
          <input
            id="pix-key"
            value={pixKey}
            onChange={(event) => setPixKey(event.target.value)}
            className={inputClass}
          />
        </Field>

        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-tl-mu">Taxa</dt>
            <dd>R$ 0,00</dd>
          </div>

          <div className="flex justify-between">
            <dt className="text-tl-mu">Limite diário restante</dt>
            <dd>R$ 51,22</dd>
          </div>
        </dl>
      </form>
    </Modal>
  );
}
