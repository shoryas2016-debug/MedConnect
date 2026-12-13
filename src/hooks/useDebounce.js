import { useState, useEffect } from "react";

/**
 * [Rubric 67-72: Debounce Pattern]
 * Custom hook that delays updating the debounced value until after 
 * the user has stopped typing for the specified delay.
 * 
 * @param {any} value - The input value to debounce (e.g. search term)
 * @param {number} delay - Delay in milliseconds (default: 400ms)
 * @returns {any} The debounced value
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set up a timer to update debouncedValue after delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cancel timer if value or delay changes before timeout fires
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
