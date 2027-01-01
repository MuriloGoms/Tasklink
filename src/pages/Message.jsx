import { useEffect, useRef, useState } from "react";
import { Paperclip, X } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Page } from "../components/layout/Page";
import { Tag, btnOutline, btnPrimary, inputClass } from "../components/ui/Surface";
import { useAuth } from "../context/AuthContext";
import { useRealtime } from "../hooks/useRealtime";
import { API_URL } from "../service/api";
import * as MessageService from "../service/messageService";

const MAX_SIZE = 10 * 1024 * 1024;
const ACCEPT = ".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,.xls,.xlsx,.txt";

// Rótulo das mensagens geradas pelo fluxo da missão
const events = {
  delivery: "Entrega enviada",
  approved: "Entrega aceita",
  rejected: "Entrega recusada",
};

const formatTime = (date) =>
  new Date(date).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

export function Message() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [file, setFile] = useState(null);
  const [sending, setSending] = useState(false);
  const activeRef = useRef(null);
  const listRef = useRef(null);

  async function loadConversations() {
    const { rows } = await MessageService.getConversations();
    // a conversa aberta já está sendo lida
    setConversations(rows.map((c) => (c.user_id === activeRef.current ? { ...c, unread: 0 } : c)));
    return rows;
  }

  async function loadMessages(id) {
    const { rows } = await MessageService.getMessages(id);
    // ignora a resposta se o usuário já trocou de conversa
    if (activeRef.current === id) setMessages(rows);
  }

  async function refresh() {
    try {
      if (activeRef.current) await loadMessages(activeRef.current);
      const rows = await loadConversations();
      if (!activeRef.current && rows.length > 0) await openConversation(rows[0].user_id);
    } catch (error) {
      toast.add({ description: error.message, type: "error" });
    }
  }

  async function openConversation(id) {
    activeRef.current = id;
    setActiveId(id);
    setMessages([]);
    setDraft("");
    setFile(null);

    try {
      await loadMessages(id);
      await loadConversations();
    } catch (error) {
      toast.add({ description: error.message, type: "error" });
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  useRealtime(refresh);

  useEffect(() => {
    listRef.current?.scrollTo(0, listRef.current.scrollHeight);
  }, [messages]);

  function handleFile(event) {
    const selected = event.target.files?.[0];
    event.target.value = "";

    if (selected && selected.size > MAX_SIZE) {
      toast.add({ description: "O arquivo deve ter até 10 MB.", type: "warning" });
    } else if (selected) {
      setFile(selected);
    }
  }

  async function handleSend(event) {
    event.preventDefault();

    if (sending || (!draft.trim() && !file)) return;

    setSending(true);

    try {
      await MessageService.sendMessage(activeId, draft.trim(), file);
      setDraft("");
      setFile(null);
      await refresh();
    } catch (error) {
      toast.add({ description: error.message, type: "error" });
    } finally {
      setSending(false);
    }
  }

  const active = conversations.find((c) => c.user_id === activeId);
  const visible = conversations.filter((c) =>
    c.user_name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Page title="Mensagens" subtitle="Converse com criadores e participantes das missões.">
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
            {conversations.length === 0 && (
              <p className="p-3 text-sm text-tl-mu">
                Nenhuma conversa ainda. Ela é criada quando uma missão é entregue.
              </p>
            )}

            {visible.map((c) => (
              <button
                key={c.user_id}
                type="button"
                onClick={() => openConversation(c.user_id)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl p-3 text-left transition hover:bg-tl-s2 ${
                  c.user_id === activeId ? "bg-tl-s2" : ""
                }`}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-tl-bd text-sm font-semibold">
                  {c.user_name[0]}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex justify-between gap-2">
                    <b className="truncate text-sm">{c.user_name}</b>
                    <span className="text-xs text-tl-mu">{formatTime(c.sent_at)}</span>
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-tl-mu">
                    {c.content || c.attachment_name || "Atualização da missão"}
                  </span>
                </span>

                {c.unread > 0 && <Tag variant="filled">{c.unread}</Tag>}
              </button>
            ))}
          </div>
        </aside>

        <section className="flex min-h-0 flex-col rounded-2xl border border-tl-bd bg-tl-sf">
          {active ? (
            <>
              <header className="border-b border-tl-bd px-5 py-4">
                <b>{active.user_name}</b>
              </header>

              <div ref={listRef} className="flex flex-1 flex-col gap-3 overflow-y-auto p-5">
                {messages.map((m) => (
                  <MessageBubble key={m.message_id} message={m} mine={String(m.sender_id) === String(user?.id)} />
                ))}
              </div>

              {file && (
                <div className="flex items-center gap-2 border-t border-tl-bd px-4 pt-3 text-sm">
                  <Paperclip size={14} />
                  <span className="min-w-0 truncate">{file.name}</span>
                  <button type="button" onClick={() => setFile(null)} aria-label="Remover anexo" className="cursor-pointer">
                    <X size={14} />
                  </button>
                </div>
              )}

              <form onSubmit={handleSend} className="flex gap-3 border-t border-tl-bd p-4">
                <label title="Anexar imagem ou documento" className={`${btnOutline} flex items-center focus-within:border-tl-tx`}>
                  <Paperclip size={18} />
                  <input type="file" accept={ACCEPT} onChange={handleFile} aria-label="Anexar arquivo" className="sr-only" />
                </label>

                <input
                  value={draft}
                  maxLength={2000}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Escreva uma mensagem..."
                  aria-label="Mensagem"
                  className={inputClass}
                />

                <button type="submit" disabled={sending} className={btnPrimary}>Enviar</button>
              </form>
            </>
          ) : (
            <p className="m-auto p-5 text-sm text-tl-mu">Selecione uma conversa.</p>
          )}
        </section>
      </div>
    </Page>
  );
}

function MessageBubble({ message, mine }) {
  const url = message.attachment_url && `${API_URL}${message.attachment_url}`;

  return (
    <div
      className={`max-w-[70%] space-y-1.5 rounded-2xl border px-4 py-2.5 text-sm leading-relaxed ${
        mine ? "self-end border-tl-tx bg-tl-tx text-tl-bg" : "self-start border-tl-bd"
      }`}
    >
      {events[message.kind] && (
        <p className="text-xs font-semibold uppercase">
          {events[message.kind]}
          {message.mission_title && ` · ${message.mission_title}`}
        </p>
      )}

      {message.content && <p className="whitespace-pre-wrap wrap-break-words">{message.content}</p>}

      {url && (
        <a href={url} target="_blank" rel="noreferrer" className="block underline">
          {/\.(jpg|png|webp)$/.test(url) ? (
            <img src={url} alt={message.attachment_name ?? "Anexo"} className="max-h-56 rounded-xl" />
          ) : (
            message.attachment_name ?? "Abrir anexo"
          )}
        </a>
      )}

      <p className="text-[11px] opacity-60">{formatTime(message.sent_at)}</p>
    </div>
  );
}
