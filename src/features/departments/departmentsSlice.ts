import { createSlice } from "@reduxjs/toolkit";
import type { Department, Employee } from "../../shared/types";
import { departments } from "../../mock/departments";
import { employees } from "../../mock/employees";

interface DepartmentsState {
  list: Department[];
  employees: Employee[];
  loading: boolean;
  error: string | null;
}

const initialState: DepartmentsState = {
  // MOCK: Replace with GET /api/departments + GET /api/employees.
  list: departments,
  employees,
  loading: false,
  error: null,
};

const slice = createSlice({
  name: "departments",
  initialState,
  reducers: {},
});

export default slice.reducer;
