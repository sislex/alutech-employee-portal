import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UiSettings } from "../../shared/types";

const initialState: UiSettings & { saveStatus: "idle" | "success" } = {
  theme: "light",
  language: "ru",
  fontSize: "sm",
  density: "standard",
  notifications: {
    email: true,
    push: true,
    schedule: true,
    attendance: false,
    department: true,
  },
  saveStatus: "idle",
};

const slice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    updateSettings(state, action: PayloadAction<Partial<UiSettings>>) {
      Object.assign(state, action.payload);
    },
    updateNotifications(state, action: PayloadAction<Partial<UiSettings["notifications"]>>) {
      state.notifications = { ...state.notifications, ...action.payload };
    },
    saveSettings(state) {
      // TODO: Replace with PUT /api/settings
      state.saveStatus = "success";
    },
    resetSettings() {
      return { ...initialState };
    },
    clearSaveStatus(state) {
      state.saveStatus = "idle";
    },
  },
});

export const { updateSettings, updateNotifications, saveSettings, resetSettings, clearSaveStatus } = slice.actions;
export default slice.reducer;
