import { useEffect } from "react";
import { useAppSelector } from "../../app/store";

// Applies font-size and density preferences to document root.
export function useDensity() {
  const { fontSize, density } = useAppSelector((s) => s.settings);

  useEffect(() => {
    const root = document.documentElement;
    const sizeMap = { sm: "14px", md: "16px", lg: "18px" } as const;
    root.style.setProperty("--font-size", sizeMap[fontSize]);
    root.dataset.density = density;
  }, [fontSize, density]);
}
