import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  ExternalLink,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import {
  CURATED_ARTICLES,
  type IntelCategory,
  type IntelItem,
} from '../data/intel';
import { Reveal } from './Reveal';
import { SignalWaveformCanvas } from './SecurityMotion';
import type { VulgoneTheme } from './ThemeToggle';

interface SourceMeta {
  id: string;
  name: string;
  ok: boolean;
  count: number;
  error?: string;
}

type FilterOption = 'All' | IntelCategory | 'Saved';

const BOOKMARKS_KEY = 'vulgone_saved_intel_v1';

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Live Alerts',
  'Data Breaches',
  'AI Technology',
  'How It Works',
  'Saved',
];

function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Recent';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function ThreatIntelSection({
  theme,
  onNotify,
}: {
  theme: VulgoneTheme;
  onNotify: (msg: string) => void;
}) {
  const [liveItems, setLiveItems] = useState<IntelItem[]>([]);
  const [sources, setSources] = useState<SourceMeta[]>([]);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [feedError, setFeedError] = useState<string | null>(null);

  const [filter, setFilter] = useState<FilterOption>('All');
  const [query, setQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [activeArticle, setActiveArticle] = useState<IntelItem | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      if (raw) setBookmarks(JSON.parse(raw));
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    if (activeArticle) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeArticle]);

  const fetchLiveFeed = useCallback(async (force = false) => {
    if (force) setRefreshing(true);
    else setLoading(true);
    setFeedError(null);

    try {
      const res = await fetch(`/api/threat-feed${force ? '?refresh=1' : ''}`);
      const data = await res.json();
      if (!res.ok) {
        setFeedError(data.error || 'Could not reach live advisory sources.');
      } else {
        setLiveItems(Array.isArray(data.items) ? data.items : []);
        setSources(Array.isArray(data.sources) ? data.sources : []);
        setFetchedAt(data.fetchedAt || null);
        if (force) {
          const okCount = (data.sources || []).filter((s: SourceMeta) => s.ok).length;
          if (okCount === 0) {
            setFeedError('All upstream RSS feeds timed out. Showing curated technical research.');
          } else {
            onNotify(`Updated live feed from ${okCount} sources`);
          }
        }
      }
    } catch {
      setFeedError('Unable to fetch live feeds right now. Showing curated Vulgone research.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [onNotify]);

  useEffect(() => {
    fetchLiveFeed(false);
  }, [fetchLiveFeed]);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
      try {
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      onNotify(exists ? 'Removed from saved briefings' : 'Saved briefing locally');
      return next;
    });
  };

  const combinedItems = useMemo(() => {
    const merged: IntelItem[] = [...CURATED_ARTICLES, ...liveItems];
    return merged.sort((a, b) => {
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });
  }, [liveItems]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return combinedItems.filter((item) => {
      if (filter === 'Saved' && !bookmarks.includes(item.id)) return false;
      if (filter !== 'All' && filter !== 'Saved' && item.category !== filter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [combinedItems, filter, query, bookmarks]);

  const okSourceCount = sources.filter((s) => s.ok).length;

  return (
    <section
      id="intel"
      className="py-20 sm:py-24 lg:py-28 border-b"
      style={{
        backgroundColor: 'var(--vg-canvas)',
        borderColor: 'var(--vg-hairline)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium tracking-wide" style={{ color: 'var(--vg-accent)' }}>
                Threat Intelligence &amp; Technical Journal
              </p>
              <h2
                className="mt-2 font-editorial text-3xl font-medium tracking-[-0.02em] sm:text-[2.4rem] leading-[1.14]"
                style={{ color: 'var(--vg-ink)', textWrap: 'balance' }}
              >
                Latest cybersecurity trends, data breaches, and how AI works under the hood.
              </h2>
              <p
                className="mt-3 max-w-2xl text-[15px] leading-relaxed"
                style={{ color: 'var(--vg-ink-muted)' }}
              >
                Aggregating live advisories from public security feeds alongside Vulgone research
                explainers on prompt injection, supply-chain breaches, API flaws, and adversarial
                machine learning.
              </p>

              <div
                className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs"
                style={{ color: 'var(--vg-ink-muted)' }}
              >
                <span>
                  {loading
                    ? 'Contacting upstream feeds...'
                    : okSourceCount > 0
                      ? `${okSourceCount} of ${sources.length} live feeds active`
                      : 'Curated library active'}
                </span>
                {fetchedAt && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      Updated {new Date(fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => fetchLiveFeed(true)}
                  disabled={refreshing}
                  className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-[var(--vg-accent)] disabled:opacity-50 cursor-pointer"
                  style={{ color: 'var(--vg-ink)' }}
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                  Refresh live feed
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="h-full min-h-[190px] max-h-[250px] lg:max-h-none overflow-hidden rounded-lg"
                style={{
                  backgroundColor: 'var(--vg-surface)',
                  border: '1px solid var(--vg-hairline-strong)',
                  boxShadow: 'inset 0 1px 0 var(--vg-metallic-sheen), var(--vg-shadow-card)',
                }}
              >
                <SignalWaveformCanvas theme={theme} />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Controls Bar: Filters + Search */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter intelligence feed"
            className="flex gap-1 overflow-x-auto rounded-lg p-1 clean-scroll"
            style={{
              backgroundColor: 'var(--vg-surface-muted)',
              border: '1px solid var(--vg-hairline)',
            }}
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              const label =
                option === 'Saved' && bookmarks.length > 0
                  ? `Saved (${bookmarks.length})`
                  : option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className="rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--vg-band)' : 'transparent',
                    color: active ? 'var(--vg-band-ink)' : 'var(--vg-ink-muted)',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--vg-ink-muted)' }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search CVEs, RAG, breaches..."
              aria-label="Search threat intelligence articles"
              className="w-full rounded-md py-2 pl-9 pr-3 text-xs placeholder:opacity-75"
              style={{
                backgroundColor: 'var(--vg-surface)',
                border: '1px solid var(--vg-hairline)',
                color: 'var(--vg-ink)',
              }}
            />
          </div>
        </div>

        {feedError && (
          <div
            className="mt-5 flex items-start gap-2.5 rounded-md px-4 py-3 text-xs"
            style={{
              backgroundColor: 'var(--vg-warn-bg)',
              border: '1px solid var(--vg-warn-border)',
              color: 'var(--vg-warn-text)',
            }}
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{feedError}</span>
          </div>
        )}

        {loading && liveItems.length === 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-52 rounded-lg p-6 animate-pulse"
                style={{
                  backgroundColor: 'var(--vg-surface)',
                  border: '1px solid var(--vg-hairline)',
                }}
              >
                <div className="h-3 w-1/3 rounded" style={{ backgroundColor: 'var(--vg-surface-muted)' }} />
                <div className="mt-4 h-5 w-4/5 rounded" style={{ backgroundColor: 'var(--vg-surface-muted)' }} />
                <div className="mt-2 h-5 w-2/3 rounded" style={{ backgroundColor: 'var(--vg-surface-muted)' }} />
                <div className="mt-4 h-3 w-full rounded" style={{ backgroundColor: 'var(--vg-surface-muted)' }} />
                <div className="mt-2 h-3 w-5/6 rounded" style={{ backgroundColor: 'var(--vg-surface-muted)' }} />
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div
            className="mt-8 rounded-lg p-12 text-center surface-card"
          >
            <p className="font-display text-base font-semibold" style={{ color: 'var(--vg-ink)' }}>
              {filter === 'Saved'
                ? 'No saved briefings yet.'
                : 'No matching articles found.'}
            </p>
            <p className="mt-2 text-xs" style={{ color: 'var(--vg-ink-muted)' }}>
              {filter === 'Saved'
                ? 'Bookmark any advisory or technical article to read it later.'
                : 'Try adjusting your search keywords or switching category filters.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('All');
                setQuery('');
              }}
              className="mt-5 inline-flex items-center rounded-md px-4 py-2 text-xs font-semibold transition-colors hover:bg-[var(--vg-surface-muted)] cursor-pointer"
              style={{
                border: '1px solid var(--vg-hairline)',
                color: 'var(--vg-ink)',
              }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.slice(0, 15).map((item) => {
              const isSaved = bookmarks.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="surface-card group flex h-full flex-col justify-between rounded-lg p-6 hover:-translate-y-0.5"
                >
                  <div>
                    <div
                      className="flex items-center justify-between gap-2 text-xs"
                      style={{ color: 'var(--vg-ink-muted)' }}
                    >
                      <div className="flex min-w-0 items-center gap-1.5 truncate">
                        <span className="font-medium" style={{ color: 'var(--vg-ink)' }}>
                          {item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{item.source}</span>
                        {item.severity && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span
                              style={{
                                fontWeight: item.severity === 'Critical' || item.severity === 'High' ? 600 : 500,
                                color:
                                  item.severity === 'Critical'
                                    ? 'var(--vg-danger-text)'
                                    : item.severity === 'High'
                                      ? 'var(--vg-accent)'
                                      : 'var(--vg-ink-muted)',
                              }}
                            >
                              {item.severity}
                            </span>
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(item.id)}
                        aria-label={isSaved ? 'Remove bookmark' : 'Save article'}
                        className="shrink-0 transition-colors cursor-pointer"
                        style={{
                          color: isSaved ? 'var(--vg-accent)' : 'var(--vg-ink-soft)',
                        }}
                      >
                        <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveArticle(item)}
                      className="mt-3 block text-left cursor-pointer"
                    >
                      <h3
                        className="font-display text-[17px] font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-[var(--vg-accent)]"
                        style={{ color: 'var(--vg-ink)' }}
                      >
                        {item.title}
                      </h3>
                    </button>

                    <p
                      className="mt-2.5 text-xs leading-relaxed line-clamp-3"
                      style={{ color: 'var(--vg-ink-muted)' }}
                    >
                      {item.summary}
                    </p>
                  </div>

                  <div
                    className="mt-5 flex items-center justify-between border-t pt-4 text-xs"
                    style={{
                      borderColor: 'var(--vg-hairline)',
                      color: 'var(--vg-ink-soft)',
                    }}
                  >
                    <span className="tabular-nums">
                      {formatRelativeDate(item.publishedAt)} · {item.readTime}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveArticle(item)}
                      className="inline-flex items-center gap-1 font-semibold transition-colors hover:text-[var(--vg-accent)] whitespace-nowrap shrink-0 cursor-pointer"
                      style={{ color: 'var(--vg-ink)' }}
                    >
                      {item.origin === 'curated' ? 'Read article' : 'Open brief'}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Article Reading Slide-Over Drawer */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex justify-end backdrop-blur-[2px] animate-fade"
          style={{ backgroundColor: 'var(--vg-scrim)' }}
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="intel-drawer-title"
        >
          <div
            className="animate-drawer clean-scroll flex h-full w-full max-w-2xl flex-col shadow-2xl overflow-y-auto"
            style={{ backgroundColor: 'var(--vg-surface)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="sticky top-0 z-10 flex items-center justify-between border-b backdrop-blur-sm px-6 py-4"
              style={{
                borderColor: 'var(--vg-hairline)',
                backgroundColor: 'var(--vg-surface)',
              }}
            >
              <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--vg-ink-muted)' }}>
                <span className="font-medium" style={{ color: 'var(--vg-ink)' }}>
                  {activeArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.source}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeArticle.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleBookmark(activeArticle.id)}
                  aria-label="Toggle bookmark"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-[var(--vg-surface-muted)] cursor-pointer"
                  style={{
                    border: '1px solid var(--vg-hairline)',
                    color: bookmarks.includes(activeArticle.id) ? 'var(--vg-accent)' : 'var(--vg-ink)',
                  }}
                >
                  <Bookmark
                    className={`h-4 w-4 ${bookmarks.includes(activeArticle.id) ? 'fill-current' : ''}`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-[var(--vg-surface-muted)] cursor-pointer"
                  style={{
                    border: '1px solid var(--vg-hairline)',
                    color: 'var(--vg-ink)',
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 px-6 py-8 sm:px-8">
              <h3
                id="intel-drawer-title"
                className="font-editorial text-2xl font-medium leading-tight tracking-tight sm:text-[32px]"
                style={{ color: 'var(--vg-ink)' }}
              >
                {activeArticle.title}
              </h3>

              <div
                className="mt-3 flex flex-wrap items-center gap-2 text-xs"
                style={{ color: 'var(--vg-ink-muted)' }}
              >
                {activeArticle.author && (
                  <>
                    <span>By {activeArticle.author}</span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span className="tabular-nums">{formatRelativeDate(activeArticle.publishedAt)}</span>
                {activeArticle.severity && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold" style={{ color: 'var(--vg-ink)' }}>
                      {activeArticle.severity}
                    </span>
                  </>
                )}
              </div>

              <p className="mt-6 text-[15px] leading-[1.72]" style={{ color: 'var(--vg-ink)' }}>
                {activeArticle.summary}
              </p>

              {activeArticle.sections && activeArticle.sections.length > 0 ? (
                <div
                  className="mt-8 space-y-8 border-t pt-8"
                  style={{ borderColor: 'var(--vg-hairline)' }}
                >
                  {activeArticle.sections.map((section) => (
                    <div key={section.heading}>
                      <h4
                        className="font-display text-lg font-semibold"
                        style={{ color: 'var(--vg-ink)' }}
                      >
                        {section.heading}
                      </h4>
                      <p
                        className="mt-3 text-[15px] leading-[1.72]"
                        style={{ color: 'var(--vg-ink-muted)' }}
                      >
                        {section.body}
                      </p>
                      {section.bullets && (
                        <ul
                          className="mt-4 space-y-2.5 text-sm leading-relaxed"
                          style={{ color: 'var(--vg-ink-muted)' }}
                        >
                          {section.bullets.map((b) => (
                            <li key={b} className="flex gap-2.5">
                              <span className="font-semibold" style={{ color: 'var(--vg-accent)' }}>
                                ·
                              </span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {section.codeSnippet && (
                        <pre
                          className="mt-4 overflow-x-auto rounded-lg p-4 font-mono text-xs leading-relaxed"
                          style={{
                            backgroundColor: 'var(--vg-band)',
                            color: 'var(--vg-band-ink)',
                          }}
                        >
                          <code>{section.codeSnippet}</code>
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className="mt-8 rounded-lg p-6"
                  style={{
                    backgroundColor: 'var(--vg-canvas)',
                    border: '1px solid var(--vg-hairline)',
                  }}
                >
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--vg-ink-muted)' }}>
                    This live advisory was retrieved directly from{' '}
                    <span className="font-semibold" style={{ color: 'var(--vg-ink)' }}>
                      {activeArticle.source}
                    </span>
                    . Open the original publisher link below for full indicators, patches, and
                    technical references.
                  </p>
                  {activeArticle.sourceUrl && (
                    <a
                      href={activeArticle.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors bg-[var(--vg-band)] text-[var(--vg-band-ink)] hover:bg-[var(--vg-accent)] hover:text-[#FAF7F2]"
                    >
                      Read Full Advisory at {activeArticle.source}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
