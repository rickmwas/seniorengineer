"use client";

import { useState } from "react";
import styles from "./OsApps.module.css";

type QueuedMutation = {
  id: string;
  surface: "Mother" | "Clinic";
  action: string;
  state: "QUEUED_LOCAL" | "SYNCED";
};

export function SandboxApp() {
  const [isOnline, setIsOnline] = useState(false);
  const [queue, setQueue] = useState<QueuedMutation[]>([
    {
      id: "mut-01",
      surface: "Clinic",
      action: "Record prenatal checkup (synthetic)",
      state: "QUEUED_LOCAL",
    },
  ]);

  const [paymentState, setPaymentState] = useState<
    "IDLE" | "STK_PENDING" | "CONFIRMED"
  >("IDLE");
  const [seenWebhooks, setSeenWebhooks] = useState<string[]>([]);
  const [webhookLog, setWebhookLog] = useState<string[]>([
    "Ready. Trigger STK Push, then test duplicate webhook delivery.",
  ]);

  function enqueueMutation(surface: "Mother" | "Clinic") {
    const id = `mut-${String(queue.length + 1).padStart(2, "0")}`;
    const next: QueuedMutation = {
      id,
      surface,
      action:
        surface === "Mother"
          ? "Log symptom note (synthetic)"
          : "Update visit note (synthetic)",
      state: isOnline ? "SYNCED" : "QUEUED_LOCAL",
    };
    setQueue((prev) => [...prev, next]);
  }

  function toggleNetwork() {
    const nextOnline = !isOnline;
    setIsOnline(nextOnline);
    if (nextOnline) {
      setQueue((prev) => prev.map((m) => ({ ...m, state: "SYNCED" })));
    }
  }

  function triggerStk() {
    setPaymentState("STK_PENDING");
    setSeenWebhooks([]);
    setWebhookLog((prev) => [...prev, "[STK] Checkout initiated -> STK_PENDING"]);
  }

  function sendWebhook(eventId: string) {
    if (paymentState === "IDLE") {
      setWebhookLog((prev) => [...prev, "[GUARD] Ignored: no active checkout."]);
      return;
    }
    if (seenWebhooks.includes(eventId)) {
      setWebhookLog((prev) => [
        ...prev,
        `[IDEMPOTENCY] Duplicate ${eventId} blocked — ledger unchanged.`,
      ]);
      return;
    }
    setSeenWebhooks((prev) => [...prev, eventId]);
    setPaymentState("CONFIRMED");
    setWebhookLog((prev) => [
      ...prev,
      `[WEBHOOK] Verified ${eventId} -> CONFIRMED (credited once).`,
    ]);
  }

  return (
    <div className={styles.stack}>
      {/* TotoAfya Offline Sync Queue Simulator */}
      <section className={styles.card}>
        <div className={styles.rowBetween}>
          <h3 className={styles.title}>TotoAfya · Offline Mutation Queue</h3>
          <button
            type="button"
            className={isOnline ? styles.primaryBtn : styles.actionBtn}
            onClick={toggleNetwork}
          >
            Network: {isOnline ? "ONLINE" : "OFFLINE"}
          </button>
        </div>

        <div className={styles.tabRow}>
          <button
            type="button"
            className={styles.actionBtn}
            onClick={() => enqueueMutation("Mother")}
          >
            + Mother Write
          </button>
          <button
            type="button"
            className={styles.actionBtn}
            onClick={() => enqueueMutation("Clinic")}
          >
            + Clinic Write
          </button>
        </div>

        <pre className={styles.pre}>
          {queue
            .map((m) => `${m.id} [${m.surface}] ${m.action} -> ${m.state}`)
            .join("\n")}
        </pre>
      </section>

      {/* Unpreset Pay Webhook Idempotency Simulator */}
      <section className={styles.card}>
        <div className={styles.rowBetween}>
          <h3 className={styles.title}>Unpreset Pay · Webhook Idempotency</h3>
          <span className={styles.meta}>STATE: {paymentState}</span>
        </div>

        <div className={styles.tabRow}>
          <button type="button" className={styles.primaryBtn} onClick={triggerStk}>
            1. Start STK Push
          </button>
          <button
            type="button"
            className={styles.actionBtn}
            onClick={() => sendWebhook("evt_101")}
          >
            2. Send Webhook evt_101
          </button>
          <button
            type="button"
            className={styles.actionBtn}
            onClick={() => sendWebhook("evt_101")}
          >
            3. Replay evt_101
          </button>
        </div>

        <pre className={styles.pre}>{webhookLog.slice(-4).join("\n")}</pre>
      </section>
    </div>
  );
}
