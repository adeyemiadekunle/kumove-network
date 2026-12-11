import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { SiteFrame } from '@/components/site/SiteFrame';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <SiteFrame>
      <section className="page-hero">
        <div className="container-wide">
          <div className="max-w-xl rounded-3xl border border-border/80 bg-card p-8 sm:p-10 shadow-md">
            <div className="flex items-center gap-3 text-secondary mb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-muted">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="font-mono-brand text-xs uppercase tracking-widest">
                404 / Off the route
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              This stop is not on the map.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The page you are looking for may have moved or does not exist. Head back to the main route or track an active parcel.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-5 py-4 text-sm font-bold">
                <Link href="/">
                  Back to home <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-5 py-4 text-sm font-bold">
                <Link href="/track">Track a delivery</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
