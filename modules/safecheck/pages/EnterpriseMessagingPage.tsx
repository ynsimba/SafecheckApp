import { useMemo, useState } from "react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { ConversationList } from "../components/messaging/ConversationList";
import { ChatPanel } from "../components/messaging/ChatPanel";
import {
  enterpriseChatMessages,
  enterpriseMessageThreads,
} from "../data";
import { cn } from "@/shared/lib/cn";

function formatNow(): { date: string; time: string } {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return {
    date: `${day}/${month}/${year}`,
    time: `${hours}:${minutes}`,
  };
}

export function EnterpriseMessagingPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.messaging;

  const [threads, setThreads] = useState<MessageThread[]>(enterpriseMessageThreads);
  const [messages, setMessages] = useState<ChatMessage[]>(enterpriseChatMessages);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(
    enterpriseMessageThreads[0]?.id ?? null,
  );
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [draft, setDraft] = useState("");
  const [mobileChatMode, setMobileChatMode] = useState(false);

  const filteredThreads = useMemo(() => {
    return threads.filter((thread) => {
      const haystack = `${thread.name} ${thread.subtitle} ${thread.lastMessage}`.toLowerCase();
      const bySearch = search ? haystack.includes(search.toLowerCase()) : true;
      const byFilter = filter === "unread" ? thread.unreadCount > 0 : true;
      return bySearch && byFilter;
    });
  }, [threads, search, filter]);

  const selectedThread = threads.find((thread) => thread.id === selectedThreadId) ?? null;

  const threadMessages = useMemo(
    () =>
      messages
        .filter((message) => message.threadId === selectedThreadId)
        .sort((a, b) => {
          const dateA = `${a.date} ${a.time}`;
          const dateB = `${b.date} ${b.time}`;
          return dateA.localeCompare(dateB);
        }),
    [messages, selectedThreadId],
  );

  const handleSelectThread = (threadId: string) => {
    setSelectedThreadId(threadId);
    setMobileChatMode(true);
    setThreads((current) =>
      current.map((thread) =>
        thread.id === threadId ? { ...thread, unreadCount: 0 } : thread,
      ),
    );
  };

  const handleSend = () => {
    const content = draft.trim();
    if (!content || !selectedThreadId) return;

    const { date, time } = formatNow();
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      threadId: selectedThreadId,
      sender: "me",
      content,
      time,
      date,
    };

    setMessages((current) => [...current, newMessage]);
    setThreads((current) =>
      current.map((thread) =>
        thread.id === selectedThreadId
          ? {
              ...thread,
              lastMessage: content,
              lastMessageAt: time,
              lastMessageDate: date,
            }
          : thread,
      ),
    );
    setDraft("");
  };

  const showListOnMobile = !mobileChatMode;
  const showChatOnMobile = mobileChatMode;

  return (
    <>
      <Breadcrumbs
        homeHref="/dashboard/enterprise"
        items={[
          { label: t.safecheck.nav.communication },
          { label: labels.pageTitle },
        ]}
      />

      <div className="theme-card overflow-hidden">
        <div className="border-b border-border px-5 py-4">
          <h1 className="text-base font-semibold text-foreground">{labels.pageTitle}</h1>
          <p className="mt-1 text-sm text-muted">{labels.subtitle}</p>
        </div>

        <div className="h-[min(72vh,720px)] lg:grid lg:grid-cols-[340px_1fr]">
          <div
            className={cn(
              "h-full min-h-0",
              showListOnMobile ? "block" : "hidden lg:block",
            )}
          >
            <ConversationList
              threads={filteredThreads}
              selectedId={selectedThreadId}
              search={search}
              filter={filter}
              labels={{
                searchPlaceholder: labels.searchPlaceholder,
                filters: labels.filters,
                empty: labels.emptyList,
              }}
              onSearchChange={setSearch}
              onFilterChange={setFilter}
              onSelect={handleSelectThread}
            />
          </div>

          <div
            className={cn(
              "h-full min-h-0",
              showChatOnMobile ? "block" : "hidden lg:block",
            )}
          >
            <ChatPanel
              thread={selectedThread}
              messages={threadMessages}
              draft={draft}
              labels={labels.chat}
              showBackButton
              onBack={() => setMobileChatMode(false)}
              onDraftChange={setDraft}
              onSend={handleSend}
            />
          </div>
        </div>
      </div>
    </>
  );
}
