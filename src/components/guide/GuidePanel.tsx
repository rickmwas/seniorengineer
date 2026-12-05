"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { STARTER_PROMPTS, type AllowlistedRoute } from "@/lib/guide/types";
import { useGuide } from "./GuideContext";
import styles from "./GuidePanel.module.css";

export function GuidePanel() {
  const {
    isOpen,
    isLoading,
    error,
    entries,
    activeTourIndex,
    openGuide,
    closeGuide,
    submitQuery,
    startTour,
    setActiveTourIndex,
    resetGuide,
  } = useGuide();

  const router = useRouter();
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const feedEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeGuide();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeGuide]);

  useEffect(() => {
    if (isOpen) {
      feedEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [entries, isLoading, isOpen]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    submitQuery(inputValue);
    setInputValue("");
  }

  function handleNavigate(href: AllowlistedRoute) {
    router.push(href);
  }

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          className={styles.launcher}
          onClick={() => openGuide()}
          aria-label="Open portfolio guide"
        >
          <span className={styles.launcherDot} aria-hidden="true" />
          <span>Ask the guide</span>
        </button>
      )}

      {isOpen && (
        <div
          className={styles.backdrop}
          onClick={closeGuide}
          aria-hidden="true"
        />
      )}

      {isOpen && (
        <aside
          className={styles.panel}
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-panel-title"
        >
          <header className={styles.header}>
            <div className={styles.headerTitleGroup}>
              <span className={styles.eyebrow}>PORTFOLIO GUIDE</span>
              <h2 id="guide-panel-title" className={styles.title}>
                Verified evidence &amp; navigation
              </h2>
            </div>
            <div className={styles.headerActions}>
              {entries.length > 0 && (
                <button
                  type="button"
                  className={styles.textBtn}
                  onClick={resetGuide}
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                className={styles.closeBtn}
                onClick={closeGuide}
                aria-label="Close guide"
              >
                Close
              </button>
            </div>
          </header>

          <div className={styles.body}>
            {entries.length === 0 && !isLoading && !error && (
              <div className={styles.emptyState}>
                <p className={styles.greeting}>
                  Hey, what would you like to explore?
                </p>
                <p className={styles.emptyHint}>
                  Answers come strictly from verified portfolio records.
                </p>

                <div className={styles.promptList} role="list">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className={styles.promptChip}
                      onClick={() => submitQuery(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {entries.length > 0 && (
              <div className={styles.feed}>
                {entries.map((entry, idx) => {
                  const isLatest = idx === entries.length - 1;
                  const tour = entry.response.tour;
                  const boundedIndex = tour
                    ? Math.min(activeTourIndex, tour.stops.length - 1)
                    : 0;
                  const activeStop = tour?.stops[boundedIndex];

                  return (
                    <div key={entry.id} className={styles.turn}>
                      <p className={styles.userQuery}>{entry.query}</p>
                      <div className={styles.answerCard}>
                        <p className={styles.answerText}>
                          {entry.response.message}
                        </p>

                        {tour && isLatest && activeStop && (
                          <div className={styles.tourBox}>
                            <div className={styles.tourHeader}>
                              <span className={styles.eyebrow}>
                                {tour.topic.toUpperCase()} · STOP{" "}
                                {boundedIndex + 1} OF {tour.stops.length}
                              </span>
                            </div>
                            <p className={styles.tourStopTitle}>
                              {activeStop.title}
                            </p>
                            <p className={styles.tourStopSummary}>
                              {activeStop.summary}
                            </p>
                            <div className={styles.tourControls}>
                              <button
                                type="button"
                                className={styles.tourNavBtn}
                                disabled={boundedIndex === 0}
                                onClick={() =>
                                  setActiveTourIndex(Math.max(0, boundedIndex - 1))
                                }
                              >
                                Prev
                              </button>
                              <button
                                type="button"
                                className={styles.tourNavBtn}
                                disabled={boundedIndex >= tour.stops.length - 1}
                                onClick={() =>
                                  setActiveTourIndex(
                                    Math.min(
                                      tour.stops.length - 1,
                                      boundedIndex + 1,
                                    ),
                                  )
                                }
                              >
                                Next
                              </button>
                              <Link
                                href={activeStop.href}
                                className={styles.actionPrimary}
                              >
                                {activeStop.ctaLabel} →
                              </Link>
                            </div>
                          </div>
                        )}

                        {entry.response.actions.length > 0 && (
                          <div className={styles.actionRow}>
                            {entry.response.actions.map((action) => {
                              if (action.kind === "navigate") {
                                return (
                                  <button
                                    key={`${action.label}-${action.href}`}
                                    type="button"
                                    className={styles.actionChip}
                                    onClick={() => handleNavigate(action.href)}
                                  >
                                    {action.label} →
                                  </button>
                                );
                              }
                              if (action.kind === "tour") {
                                return (
                                  <button
                                    key={`${action.label}-${action.topic}`}
                                    type="button"
                                    className={styles.actionChip}
                                    onClick={() => startTour(action.topic)}
                                  >
                                    {action.label}
                                  </button>
                                );
                              }
                              return (
                                <button
                                  key={`${action.label}-${action.prompt}`}
                                  type="button"
                                  className={styles.actionChip}
                                  onClick={() => submitQuery(action.prompt)}
                                >
                                  {action.label}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {entry.response.sources.length > 0 && (
                          <div className={styles.sourceRow}>
                            <span className={styles.sourceLabel}>Sources:</span>
                            {entry.response.sources.map((source) => (
                              <Link
                                key={`${source.label}-${source.href}`}
                                href={source.href}
                                className={styles.sourceLink}
                              >
                                {source.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {isLoading && (
              <p className={styles.statusNote} role="status" aria-live="polite">
                Checking verified portfolio records…
              </p>
            )}

            {error && (
              <div className={styles.errorBox} role="alert">
                <p>{error}</p>
                <button
                  type="button"
                  className={styles.textBtn}
                  onClick={resetGuide}
                >
                  Reset
                </button>
              </div>
            )}

            <div ref={feedEndRef} />
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label htmlFor="guide-input" className="sr-only">
              Ask about Erick’s work, systems, or leadership
            </label>
            <input
              ref={inputRef}
              id="guide-input"
              type="text"
              className={styles.input}
              placeholder="Ask about a project, sync, payments…"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              maxLength={240}
            />
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={!inputValue.trim() || isLoading}
            >
              Ask
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
