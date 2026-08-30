"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { QueueData } from "@/types/queue";
import { advanceQueue } from "@/data/mockQueueData";

interface UseQueueSimulationOptions {
  initialData: QueueData;
  /** How often (ms) the mock queue advances by one token. Set to 0 to disable auto-advance. */
  autoAdvanceIntervalMs?: number;
}

/**
 * Simulates real-time queue updates for the MVP.
 *
 * This hook is intentionally the single place that owns queue state and its
 * update cadence, so it can later be swapped for a WebSocket/SSE subscription
 * or polling against a real API without changing any consuming component.
 */
export function useQueueSimulation({ initialData, autoAdvanceIntervalMs = 15000 }: UseQueueSimulationOptions) {
  const [data, setData] = useState<QueueData>(initialData);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [secondsSinceUpdate, setSecondsSinceUpdate] = useState(0);

  // Auto-advance the mock queue at an interval, similar to how a real
  // WebSocket/SSE push would arrive.
  useEffect(() => {
    if (autoAdvanceIntervalMs <= 0) return;
    const id = setInterval(() => {
      setData((prev) => {
        if (prev.farmersAhead <= 0) return prev; // already caught up / called
        return advanceQueue(prev);
      });
    }, autoAdvanceIntervalMs);
    return () => clearInterval(id);
  }, [autoAdvanceIntervalMs]);

  // Ticks a "seconds since last update" clock for the live indicator.
  const lastUpdatedRef = useRef(data.lastUpdated);
  useEffect(() => {
    lastUpdatedRef.current = data.lastUpdated;
  }, [data.lastUpdated]);

  useEffect(() => {
    const id = setInterval(() => {
      const diff = Math.round((Date.now() - new Date(lastUpdatedRef.current).getTime()) / 1000);
      setSecondsSinceUpdate(diff);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const refresh = useCallback(() => {
    setIsRefreshing(true);
    // Simulate a network round-trip for the manual refresh action.
    window.setTimeout(() => {
      setData((prev) => ({ ...prev, lastUpdated: new Date().toISOString() }));
      setIsRefreshing(false);
    }, 500);
  }, []);

  return { data, refresh, isRefreshing, secondsSinceUpdate };
}
