import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { formatRelativePl } from '@/lib/format-relative-pl';
import type { AnnouncementDto, AnnouncementType } from '@/types';
import { cn } from '@/lib/utils';

interface ApiResponse {
  data: AnnouncementDto[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

type TabFilter = 'all' | AnnouncementType;

function HomeAdCard({ announcement }: { announcement: AnnouncementDto }) {
  const isLost = announcement.type === 'lost';
  const typeLabel = isLost ? 'Zaginione' : 'Znalezione';
  const speciesLabel = announcement.species === 'dog' ? 'Pies' : 'Kot';
  const location = [announcement.voivodeship, announcement.poviat].filter(Boolean).join(', ');

  return (
    <article className="group min-w-0 overflow-hidden rounded-2xl border border-[#e0e5d8] bg-[#fffefb] transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative">
        <a
          href={`/ogloszenia/${announcement.id}`}
          className="block w-full focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#67844f]"
          aria-label={`Zobacz ogłoszenie: ${announcement.title}`}
        >
          {announcement.image_url ? (
            <img
              src={announcement.image_url}
              alt={announcement.title}
              className="h-49 w-full object-cover"
              loading="lazy"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
          ) : (
            <div className="flex h-49 w-full items-center justify-center bg-[#f2f4ec] text-sm text-[#69735e]">
              Brak zdjęcia
            </div>
          )}
        </a>
        <span
          className={cn(
            'absolute left-3 top-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold',
            isLost ? 'bg-[#fff1df] text-[#94501f]' : 'bg-[#edf3e5] text-[#3f6538]',
          )}
        >
          <span
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              isLost ? 'bg-[#bd6c2e]' : 'bg-[#5e804b]',
            )}
          />
          {typeLabel}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <a
            href={`/ogloszenia/${announcement.id}`}
            className="min-h-8 text-lg font-bold tracking-tight text-[#243c2e] hover:underline"
          >
            {announcement.title}
          </a>
          <span className="rounded-md bg-[#f2f4ec] px-2 py-1 text-xs text-[#69735e]">
            {speciesLabel}
          </span>
        </div>
        {location ? (
          <p className="mt-2 flex items-center gap-1.5 text-sm text-[#63705c]">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {location}
          </p>
        ) : null}
        <div className="mt-4 flex items-center justify-between border-t border-[#edf0e6] pt-3">
          <span className="flex items-center gap-1.5 text-xs text-[#6c7664]">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {formatRelativePl(announcement.created_at)}
          </span>
          <a
            href={`/ogloszenia/${announcement.id}`}
            className="flex min-h-11 items-center gap-1 text-xs font-semibold text-[#243c2e]"
          >
            Zobacz
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}

function SkeletonCard() {
  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-[#e0e5d8] bg-[#fffefb]">
      <div className="h-49 animate-pulse bg-[#e9ecdf]" />
      <div className="space-y-3 p-4">
        <div className="h-5 animate-pulse rounded bg-[#e9ecdf]" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-[#e9ecdf]" />
      </div>
    </article>
  );
}

export default function HomeAnnouncementsSection() {
  const [announcements, setAnnouncements] = useState<AnnouncementDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<TabFilter>('all');

  useEffect(() => {
    async function fetchAnnouncements() {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams({
          limit: '12',
          order_by: 'created_at',
          order: 'desc',
          status: 'active',
        });

        const response = await fetch(`/api/announcements?${params.toString()}`);
        if (!response.ok) {
          throw new Error(`Błąd HTTP: ${response.status}`);
        }

        const result: ApiResponse = await response.json();
        if (!Array.isArray(result.data)) {
          throw new Error('Nieprawidłowy format odpowiedzi API');
        }

        setAnnouncements(result.data);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Nie udało się pobrać ogłoszeń';
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    fetchAnnouncements();
  }, []);

  const filtered = useMemo(() => {
    if (tab === 'all') {
      return announcements;
    }
    return announcements.filter((a) => a.type === tab);
  }, [announcements, tab]);

  const tabCounts = useMemo(() => {
    const lost = announcements.filter((a) => a.type === 'lost').length;
    const found = announcements.filter((a) => a.type === 'found').length;
    return { all: announcements.length, lost, found };
  }, [announcements]);

  return (
    <section
      id="ogloszenia"
      className="scroll-mt-5 border-t border-[#e9ecdf] bg-[#f1f3eb] px-6 pb-15 pt-10 lg:px-12"
      aria-label="Najnowsze ogłoszenia"
    >
      <div className="mx-auto max-w-[1184px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px] text-[#697b55]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7e955f]" />
              Rozglądaj się. Pomagaj.
            </div>
            <h2 className="text-3xl font-semibold tracking-[-1px] text-[#243c2e]">
              Ktoś na nich czeka.
            </h2>
            <p className="mt-2 text-sm text-[#66705f]">
              Sprawdź najnowsze ogłoszenia. Może rozpoznasz znajomą łapkę?
            </p>
          </div>
          <a
            href="/ogloszenia"
            className="inline-flex min-h-11 items-center justify-center gap-2 px-0 text-sm font-semibold text-[#3c5d38] hover:underline"
          >
            Wszystkie ogłoszenia
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </a>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2" role="tablist" aria-label="Status ogłoszenia">
            {(
              [
                ['all', 'Wszystkie', tabCounts.all] as const,
                ['lost', 'Zaginione', tabCounts.lost] as const,
                ['found', 'Znalezione', tabCounts.found] as const,
              ] as const
            ).map(([value, label, count]) => {
              const selected = tab === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTab(value)}
                  className={cn(
                    'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-4',
                    selected
                      ? 'bg-[#304e39] text-white'
                      : 'border border-[#d9dfd0] bg-transparent text-[#59664f]',
                  )}
                >
                  {label}
                  <span
                    className={cn(
                      'ml-1 text-xs',
                      selected ? 'text-white' : 'text-[#637359]',
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="text-xs text-[#6b745f]">Od najnowszych</span>
        </div>

        {loading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-[#e0e5d8] bg-[#fffefb] p-6 text-center">
            <p className="mb-4 text-sm font-medium text-[#94501f]">
              Nie udało się pobrać ogłoszeń. Spróbuj ponownie.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl bg-[#2f523b] px-4 py-2 text-sm font-semibold text-white"
            >
              Odśwież
            </button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-[#66705f]">Brak ogłoszeń w tej kategorii.</div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((announcement) => (
              <HomeAdCard key={announcement.id} announcement={announcement} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}