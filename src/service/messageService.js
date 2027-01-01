import { apiRequest } from "./api";

export const getConversations = () => apiRequest("/messages/conversations");

export const getMessages = (userId) => apiRequest(`/messages/${userId}`);

export function sendMessage(userId, content, file) {
  const data = new FormData();
  data.append("content", content);
  if (file) data.append("file", file);

  return apiRequest(`/messages/${userId}`, { method: "POST", body: data });
}
