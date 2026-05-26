import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Employee } from "../../shared/types";
import { employees, CURRENT_USER_ID } from "../../mock/employees";

interface UserState {
  current: Employee | null;
  loading: boolean;
  error: string | null;
  editMode: boolean;
  saveStatus: "idle" | "saving" | "success" | "error";
  validationErrors: Record<string, string>;
}

const initialState: UserState = {
  // MOCK: pre-loaded from mock. Replace with GET /api/me when backend is ready.
  current: employees.find((e) => e.id === CURRENT_USER_ID) ?? null,
  loading: false,
  error: null,
  editMode: false,
  saveStatus: "idle",
  validationErrors: {},
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    enterEdit(state) {
      state.editMode = true;
      state.saveStatus = "idle";
      state.validationErrors = {};
    },
    cancelEdit(state) {
      state.editMode = false;
      state.validationErrors = {};
    },
    setValidationErrors(state, action: PayloadAction<Record<string, string>>) {
      state.validationErrors = action.payload;
    },
    saveProfile(state, action: PayloadAction<Partial<Employee>>) {
      // TODO: Replace with PUT /api/me
      if (!state.current) return;
      state.current = { ...state.current, ...action.payload };
      state.editMode = false;
      state.saveStatus = "success";
      state.validationErrors = {};
    },
    resetSaveStatus(state) {
      state.saveStatus = "idle";
    },
  },
});

export const { enterEdit, cancelEdit, setValidationErrors, saveProfile, resetSaveStatus } = userSlice.actions;
export default userSlice.reducer;
