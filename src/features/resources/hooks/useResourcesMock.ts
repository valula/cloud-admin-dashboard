import { useEffect, useMemo, useState } from "react";
import type { Resource, ResourceStatus } from "../resource";
import raw from "../mock/resources.mock.json";

type ResourcesState = {
  data: Resource[];
  isLoading: boolean;
};

function isResourceStatus(value: string): value is ResourceStatus {
  return value === "pending" || value === "active" || value === "failed";
}

function normalize(input: unknown): Resource[] {
  if (!Array.isArray(input)) return [];

  return input
    .map((x) => {
      const obj = x as Partial<Resource>;

      if (!obj.id || !obj.name || !obj.type || !obj.region || !obj.createdAt) return null;
      if (!obj.status || typeof obj.status !== "string" || !isResourceStatus(obj.status)) return null;

      return {
        id: String(obj.id),
        name: String(obj.name),
        type: String(obj.type),
        region: String(obj.region),
        status: obj.status,
        createdAt: String(obj.createdAt),
      } satisfies Resource;
    })
    .filter((x): x is Resource => x !== null);
}

export function useResourcesMock(): ResourcesState {
  const initial = useMemo(() => normalize(raw), []);
  const [state, setState] = useState<ResourcesState>({ data: [], isLoading: true });

  useEffect(() => {
    // simulate fetch delay
    const t = window.setTimeout(() => {
      setState({ data: initial, isLoading: false });
    }, 350);

    return () => window.clearTimeout(t);
  }, [initial]);

  useEffect(() => {
    // simulate lifecycle: pending -> active (80%) or failed (20%)
    if (state.isLoading) return;

    const hasPending = state.data.some((r) => r.status === "pending");
    if (!hasPending) return;

    const t = window.setTimeout(() => {
      setState((prev) => ({
        ...prev,
        data: prev.data.map((r) => {
          if (r.status !== "pending") return r;
          const next: ResourceStatus = Math.random() < 0.8 ? "active" : "failed";
          return { ...r, status: next };
        }),
      }));
    }, 1200);

    return () => window.clearTimeout(t);
  }, [state.isLoading, state.data]);

  return state;
}