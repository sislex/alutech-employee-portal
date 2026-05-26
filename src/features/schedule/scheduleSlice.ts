import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ScheduleEvent, ScheduleEventType } from "../../shared/types";
import { scheduleEvents } from "../../mock/schedule";

export type ScheduleViewMode = "month" | "week" | "day";

interface ScheduleState {
  events: ScheduleEvent[];
  viewMode: ScheduleViewMode;
  cursorDate: string; // ISO yyyy-mm-dd
  typeFilter: ScheduleEventType | "all";
  loading: boolean;
  error: string | null;
}

const initialState: ScheduleState = {
  // MOCK: Replace with GET /api/schedule.
  events: scheduleEvents,
  viewMode: "month",
  cursorDate: "2026-05-25",
  typeFilter: "all",
  loading: false,
  error: null,
};

const slice = createSlice({
  name: "schedule",
  initialState,
  reducers: {
    setViewMode(state, action: PayloadAction<ScheduleViewMode>) {
      state.viewMode = action.payload;
    },
    setCursorDate(state, action: PayloadAction<string>) {
      state.cursorDate = action.payload;
    },
    setTypeFilter(state, action: PayloadAction<ScheduleEventType | "all">) {
      state.typeFilter = action.payload;
    },
  },
});

export const { setViewMode, setCursorDate, setTypeFilter } = slice.actions;
export default slice.reducer;
