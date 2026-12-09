import { Badge } from '@/components/ui';
import { formatPages, type BookSource } from '@/lib/bookSources';

interface BookSourcesProps {
  sources: BookSource[];
}

export default function BookSources({ sources }: BookSourcesProps) {
  if (sources.length === 0) return null;

  return (
    <section aria-labelledby="book-sources-title" className="space-y-2 rounded-md bg-paper-deep p-4">
      <h2 id="book-sources-title" className="text-lg font-bold text-ink">
        Materi di buku yang berkaitan
      </h2>
      <p className="text-base text-ink-soft">Kalau mau membaca lebih lanjut, lihat bagian ini:</p>
      <ul className="space-y-2">
        {sources.map((source) => (
          <li key={`${source.bagian}-${source.halaman[0]}-${source.halaman[1]}`} className="flex flex-wrap items-center gap-2 text-lg text-ink">
            <Badge tone="accent">Bagian {source.bagian}</Badge>
            <span>
              {source.label}, {formatPages(source.halaman)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
