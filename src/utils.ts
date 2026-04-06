import type { Message } from "ai";

/** Preview for chat sidebar; AI SDK v4 often uses `parts` instead of `content`. */
export function chatTitleFromMessage(message: Message): string {
  const fromContent =
    typeof message.content === "string" ? message.content.trim() : "";
  const fromParts =
    message.parts
      ?.filter((p): p is { type: "text"; text: string } => p.type === "text")
      .map((p) => p.text)
      .join(" ")
      .trim() ?? "";
  const text = fromContent || fromParts || "Chat";
  return text.slice(0, 50) + "...";
}

export function isNewChatCreated(data: unknown): data is {
  type: "NEW_CHAT_CREATED";
  chatId: string;
} {
  return (
    typeof data === "object" &&
    data !== null &&
    "type" in data &&
    data.type === "NEW_CHAT_CREATED" &&
    "chatId" in data &&
    typeof data.chatId === "string"
  );
}
