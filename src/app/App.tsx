import { Provider } from "react-redux";
import { BrowserRouter } from "react-router";
import { store } from "./store";
import { AppRoutes } from "./routes";
import { useTheme } from "../shared/hooks/useTheme";
import { useDensity } from "../shared/hooks/useDensity";

function ThemedShell() {
  useTheme();
  useDensity();
  return <AppRoutes />;
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <ThemedShell />
      </BrowserRouter>
    </Provider>
  );
}
