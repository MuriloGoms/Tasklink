import { useState } from "react";
import { Page } from "../components/layout/Page";
import { Tag, btnPrimary, inputClass } from "../components/ui/Surface";

// TODO: trocar pelas conversas reais quando houver API de mensagens
const initialConversations = [
  { id: 1, name: "Suporte Tasklink", time: "14:32", unread: 0, messages: [
    { from: "them", text: "Olá! Como podemos ajudar?" },
    { from: "me", text: "Meu saque via PIX ainda está em processo." },
    { from: "them", text: "Verificamos aqui: ele foi aprovado e cai na sua conta em instantes." },
  ]},
  { id: 2, name: "Ana Souza", time: "11:05", unread: 2, messages: [{ from: "them", text: "Consegui terminar a missão!" }] },
  { id: 3, name: "Bruno Lima", time: "Ontem", unread: 0, messages: [{ from: "them", text: "Valeu pelo convite!" }] },
  { id: 4, name: "Criador · Pesquisa", time: "Ontem", unread: 1, messages: [{ from: "them", text: "Pode reenviar o comprovante?" }] },
];

export function Message() {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeId, setActiveId] = useState(1);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");

  const active = conversations.find((c) => c.id === activeId);

  const visible = conversations.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  function openConversation(id) {
    setActiveId(id);
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  }

  function handleSend(event) {
    event.preventDefault();

    const text = draft.trim();

    if (!text) return;

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId ? { ...c, messages: [...c.messages, { from: "me", text }] } : c,
      ),
    );

    setDraft("");
  }

  return (
    <Page title="Mensagens" subtitle="Converse com criadores de missões e com o suporte.">
      <div className="grid h-[calc(100vh-14rem)] min-h-[480px] grid-cols-1 gap-5 lg:grid-cols-[340px_minmax(0,1fr)]">
        <aside className="flex min-h-0 flex-col gap-1 rounded-2xl border border-tl-bd bg-tl-sf p-3.5">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar conversas..."
            aria-label="Buscar conversas"
            className={`${inputClass} mb-2`}
          />

          <div className="min-h-0 flex-1 overflow-y-auto">
            {visible.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => openConversation(c.id)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl p-3 text-left transition hover:bg-tl-s2 ${
                  c.id === activeId ? "bg-tl-s2" : ""
                }`}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-tl-bd text-sm font-semibold">
                  {c.name[0]}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex justify-between gap-2">
                    <b className="truncate text-sm">{c.name}</b>
                    <span className="text-xs text-tl-mu">{c.time}</span>
                  </span>

                  <span className="mt-0.5 block truncate text-xs text-tl-mu">
                    {c.messages[c.messages.length - 1]?.text}
                  </span>
                </span>

                {c.unread > 0 && <Tag variant="filled">{c.unread}</Tag>}
              </button>
            ))}
          </div>
        </aside>

        <section className="flex min-h-0 flex-col rounded-2xl border border-tl-bd bg-tl-sf">
          <header className="flex items-center gap-3 border-b border-tl-bd px-5 py-4">
            <span className="flex size-10 items-center justify-center rounded-full border border-tl-bd font-semibold">
              {active?.name[0]}
            </span>

            <b>{active?.name}</b>
          </header>

          <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-5">
            {active?.messages.map((m, index) => (
              <p
                key={index}
                className={`max-w-[70%] rounded-2xl border px-4 py-2.5 text-sm leading-relaxed ${
                  m.from === "me"
                    ? "self-end border-tl-tx bg-tl-tx text-tl-bg"
                    : "border-tl-bd"
                }`}
              >
                {m.text}
              </p>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex gap-3 border-t border-tl-bd p-4">
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Escreva uma mensagem..."
              aria-label="Mensagem"
              className={inputClass}
            />

            <button type="submit" className={btnPrimary}>Enviar</button>
          </form>
        </section>
      </div>
    </Page>
  );
}
