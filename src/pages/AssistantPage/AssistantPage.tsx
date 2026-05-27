import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, Trash2, User as UserIcon } from "lucide-react";
import { Card, CardContent } from "../../app/components/ui/card";
import { Button } from "../../app/components/ui/button";
import { Input } from "../../app/components/ui/input";
import { PageTitle } from "../../shared/ui/PageTitle";
import { ChatAttachmentView } from "../../features/assistant/ChatAttachmentView";
import { addMessage, clearChat, setThinking } from "../../features/assistant/assistantSlice";
import { answer } from "../../features/assistant/aiService";
import { useAppDispatch, useAppSelector } from "../../app/store";
import type { ChatMessage } from "../../features/assistant/types";
import { cn } from "../../app/components/ui/utils";

const SUGGESTIONS = [
  "Найди Марию",
  "Кто в IT-отделе",
  "Контакты HR",
  "Мои опоздания",
  "Когда у меня отпуск",
  "Расскажи о компании",
  "Мой руководитель",
  "Расписание сегодня",
];

export function AssistantPage() {
  const dispatch = useAppDispatch();
  const { messages, thinking } = useAppSelector((s) => s.assistant);
  const state = useAppSelector((s) => s);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      role: "user",
      text: trimmed,
      createdAt: Date.now(),
    };
    dispatch(addMessage(userMsg));
    setInput("");
    dispatch(setThinking(true));

    // TODO: Replace with real LLM call:
    // const res = await fetch("/api/assistant", { method: "POST", body: JSON.stringify({ messages }) });
    setTimeout(() => {
      const reply = answer(trimmed, state);
      dispatch(
        addMessage({
          id: `m-${Date.now()}-a`,
          role: "assistant",
          text: reply.text,
          attachment: reply.attachment,
          createdAt: Date.now(),
        })
      );
      dispatch(setThinking(false));
    }, 350);
  };

  return (
    <div className="h-full min-h-0 flex flex-col max-w-4xl mx-auto">
      <PageTitle
        title="AI ассистент"
        description="Спросите про сотрудников, отделы, посещаемость, расписание или компанию"
        actions={
          <Button variant="outline" onClick={() => dispatch(clearChat())}>
            <Trash2 className="h-4 w-4 mr-2" />
            Очистить
          </Button>
        }
      />

      <Card className="flex-1 min-h-0 flex flex-col overflow-hidden">
        <CardContent className="p-0 flex-1 min-h-0 flex flex-col">
          <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6 space-y-4">
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} />
            ))}
            {thinking && (
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-md bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="rounded-lg border bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
                  <span className="inline-flex gap-1">
                    <span className="animate-bounce">·</span>
                    <span className="animate-bounce [animation-delay:120ms]">·</span>
                    <span className="animate-bounce [animation-delay:240ms]">·</span>
                  </span>
                </div>
              </div>
            )}
          </div>

          {messages.length <= 1 && (
            <div className="px-4 md:px-6 pb-3">
              <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" /> Примеры запросов
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-sm rounded-full border bg-card px-3 py-1.5 hover:border-primary hover:text-primary transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form
            className="border-t p-3 md:p-4 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Спросите, например: «кто в отделе продаж»"
              disabled={thinking}
              autoFocus
            />
            <Button type="submit" disabled={thinking || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={cn("flex items-start gap-3", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "h-8 w-8 rounded-md flex items-center justify-center shrink-0",
          isUser ? "bg-muted text-foreground" : "bg-primary/10 text-primary"
        )}
      >
        {isUser ? <UserIcon className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      <div className={cn("max-w-[85%] min-w-0", isUser && "flex flex-col items-end")}>
        <div
          className={cn(
            "rounded-lg px-3 py-2 text-sm whitespace-pre-wrap",
            isUser ? "bg-primary text-primary-foreground" : "bg-muted/60 border"
          )}
        >
          {message.text}
        </div>
        {message.attachment && <ChatAttachmentView attachment={message.attachment} />}
      </div>
    </div>
  );
}
