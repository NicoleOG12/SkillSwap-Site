import { useCallback, useEffect, useState, type DependencyList } from 'react';

interface AsyncState<T> {
  data: T | null;
  error: Error | null;
  loading: boolean;
}

/** Executa uma função assíncrona ao montar / quando `deps` mudam, ignorando respostas obsoletas. */
export function useAsync<T>(fn: () => Promise<T>, deps: DependencyList) {
  const [state, setState] = useState<AsyncState<T>>({ data: null, error: null, loading: true });
  const [tick, setTick] = useState(0);

  // As regras abaixo são desativadas de propósito: este hook recebe `deps` dinâmicas do chamador
  // e precisa marcar `loading` ao reiniciar a busca quando elas mudam.
  /* oxlint-disable react/exhaustive-effect-dependencies, react/set-state-in-effect, react-hooks/exhaustive-deps */
  useEffect(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    fn()
      .then((data) => {
        if (!cancelled) setState({ data, error: null, loading: false });
      })
      .catch((error: unknown) => {
        console.error(error);
        if (!cancelled) {
          setState({
            data: null,
            error: error instanceof Error ? error : new Error(String(error)),
            loading: false,
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [...deps, tick]);
  /* oxlint-enable react/exhaustive-effect-dependencies, react/set-state-in-effect, react-hooks/exhaustive-deps */

  const reload = useCallback(() => setTick((t) => t + 1), []);

  return { ...state, reload };
}
