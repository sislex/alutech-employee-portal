import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  sidebarOpen: boolean;
  selectedDepartmentId: string | null;
  selectedEmployeeId: string | null;
}

const initialState: UiState = {
  sidebarOpen: true,
  selectedDepartmentId: null,
  selectedEmployeeId: null,
};

const slice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    selectDepartment(state, action: PayloadAction<string | null>) {
      state.selectedDepartmentId = action.payload;
    },
    selectEmployee(state, action: PayloadAction<string | null>) {
      state.selectedEmployeeId = action.payload;
    },
  },
});

export const { toggleSidebar, selectDepartment, selectEmployee } = slice.actions;
export default slice.reducer;
