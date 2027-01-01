import { useCallback, useEffect, useRef, useState } from 'react';
import Storage from 'expo-sqlite/kv-store';

type ValueUpdater<T> = T | ((current: T) => T);

function toError(error: unknown): Error {
  return error instanceof Error ? error : new Error(String(error));
}

export function useKeyStore<T>(key: string, initialValue: T) {
  const initialValueRef = useRef(initialValue);

  useEffect(() => {
    initialValueRef.current = initialValue;
  }, [initialValue]);

  const valueRef = useRef(initialValue);
  const [value, setValueState] = useState(initialValue);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const generationRef = useRef(0);
  const mutationRef = useRef(0);
  const writeQueueRef = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let active = true;
    const generation = ++generationRef.current;
    const mutationAtStart = mutationRef.current;
    const fallback = initialValueRef.current;

    valueRef.current = fallback;
    setValueState(fallback);
    setIsLoading(true);
    setError(null);

    Storage.getItem(key)
      .then(storedValue => {
        if (!active || generation !== generationRef.current) return;
        if (mutationAtStart !== mutationRef.current || storedValue === null)
          return;

        const parsedValue = JSON.parse(storedValue) as T;
        valueRef.current = parsedValue;
        setValueState(parsedValue);
      })
      .catch((cause: unknown) => {
        if (active && generation === generationRef.current) {
          setError(toError(cause));
        }
      })
      .finally(() => {
        if (active && generation === generationRef.current) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [key]);

  const setValue = useCallback(
    async (nextValue: ValueUpdater<T>) => {
      const next =
        typeof nextValue === 'function'
          ? (nextValue as (current: T) => T)(valueRef.current)
          : nextValue;

      const serialized = JSON.stringify(next);
      if (serialized === undefined) {
        throw new Error('The value must be JSON-serializable.');
      }

      mutationRef.current += 1;
      const generation = generationRef.current;

      valueRef.current = next;
      setValueState(next);
      setError(null);

      const write = writeQueueRef.current.then(() =>
        Storage.setItem(key, serialized),
      );
      writeQueueRef.current = write.then(
        () => undefined,
        () => undefined,
      );

      try {
        await write;
      } catch (cause) {
        if (generation === generationRef.current) {
          setError(toError(cause));
        }
        throw cause;
      }
    },
    [key],
  );

  const remove = useCallback(async () => {
    mutationRef.current += 1;
    const generation = generationRef.current;
    const fallback = initialValueRef.current;

    valueRef.current = fallback;
    setValueState(fallback);
    setError(null);

    const write = writeQueueRef.current.then(() => Storage.removeItem(key));
    writeQueueRef.current = write.then(
      () => undefined,
      () => undefined,
    );

    try {
      await write;
    } catch (cause) {
      if (generation === generationRef.current) {
        setError(toError(cause));
      }
      throw cause;
    }
  }, [key]);

  return { value, setValue, remove, isLoading, error };
}
