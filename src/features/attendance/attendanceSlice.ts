import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AttendanceRecord } from "../../shared/types";
import { attendanceRecords } from "../../mock/attendance";

export type AttendancePeriod = "day" | "week" | "month";

interface AttendanceState {
  records: AttendanceRecord[];
  period: AttendancePeriod;
  loading: boolean;
  error: string | null;
}

const initialState: AttendanceState = {
  // MOCK: Replace with GET /api/attendance.
  records: attendanceRecords,
  period: "week",
  loading: false,
  error: null,
};

const slice = createSlice({
  name: "attendance",
  initialState,
  reducers: {
    setPeriod(state, action: PayloadAction<AttendancePeriod>) {
      state.period = action.payload;
    },
  },
});

export const { setPeriod } = slice.actions;
export default slice.reducer;
