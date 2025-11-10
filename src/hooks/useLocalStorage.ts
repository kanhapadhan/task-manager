import { useState, useEffect } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const jsonValue = localStorage.getItem(key);
      if (jsonValue != null) {
        const parsed = JSON.parse(jsonValue);

        // Special fix: convert any "dueDate" strings back to Date objects
        if (Array.isArray(parsed)) {
          return parsed.map((item) =>
            item.dueDate ? { ...item, dueDate: new Date(item.dueDate) } : item,
          ) as T;
        }

        return parsed;
      } else {
        return initialValue;
      }
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
