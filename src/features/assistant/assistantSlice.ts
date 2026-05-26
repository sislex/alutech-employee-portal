import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ChatMessage } from "./types";

interface AssistantState {
  messages: ChatMessage[];
  thinking: boolean;
}

const initialState: AssistantState = {
  messages: [
    {
      id: "m-0",
      role: "assistant",
      text:
        "Здравствуйте! Я ассистент личного кабинета Алютех. Помогу найти сотрудников и отделы, расскажу о вашей посещаемости и расписании. Напишите «помощь», чтобы увидеть примеры запросов.",
      createdAt: Date.now(),
    },
  ],
  thinking: false,
};

const slice = createSlice({
  name: "assistant",
  initialState,
  reducers: {
    addMessage(state, action: PayloadAction<ChatMessage>) {
      state.messages.push(action.payload);
    },
    setThinking(state, action: PayloadAction<boolean>) {
      state.thinking = action.payload;
    },
    clearChat(state) {
      state.messages = [initialState.messages[0]];
      state.thinking = false;
    },
  },
});

export const { addMessage, setThinking, clearChat } = slice.actions;
export default slice.reducer;
