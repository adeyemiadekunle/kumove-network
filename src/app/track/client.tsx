'use client';

import { type FormEvent, useState } from 'react';
import {
  ArrowRight,
  Check,
  CircleHelp,
  Clock3,
  MapPin,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import { SiteFrame } from '@/components/site/SiteFrame';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type TrackingPreview = {
  code: string;
  headline: string;
  subline: string;
  origin: string;
  destination: string;
  postcodeTrail: string;
  window: string;
  activeStep: number; // 0..3
  evidence: {
    actor: string;
    location: string;
    timestamp: string;
    proof: string;
  };
};

const sampleShipments: Record<string, TrackingPreview> = {
  'KM-7Q4N2': {
    code: 'KM-7Q4N2',
    headline: 'Your delivery is moving across Lagos.',
    subline: 'KuDriver batch crossed Third Mainland Bridge; handing off to Victoria Island KuCourier.',
    origin: 'Ikeja GRA (100271)',
    destination: 'Lekki Phase 1 (106104)',
    postcodeTrail: '100271 → 101212 → 106104',
    window: 'Today, 14:15 – 15:00 WAT',
    activeStep: 2,
    evidence: {
      actor: 'KuDriver · Tunde A.',
      location: 'Yaba Sort Node → VI Corridor',
      timestamp: '13:42 WAT · GPS verified',
      proof: 'Seal scan #8841 confirmed',
    },
  },
  'KM-4L9P8': {
    code: 'KM-4L9P8',
    headline: 'Ready for collection at Yaba KuStop.',
    subline: 'Checked in at Herbert Macaulay Bookshop KuStop. Bring your 4-digit pickup code.',
    origin: 'Surulere (101283)',
    destination: 'Yaba KuStop (101212)',
    postcodeTrail: '101283 → 101212',
    window: 'Open until 20:00 WAT today',
    activeStep: 3,
    evidence: {
      actor: 'KuStop · Mama Titi Corner Mart',
      location: '242 Herbert Macaulay Way, Yaba',
      timestamp: '12:18 WAT · Shelf B-04',
      proof: 'OTP pickup PIN active',
    },
  },
  'KM-2X8R5': {
    code: 'KM-2X8R5',
    headline: 'Delivered with recipient OTP.',
    subline: 'Handed directly to the recipient at the gate with timestamped confirmation.',
    origin: 'Wuse II, Abuja (900288)',
    destination: 'Gwarinpa (900108)',
    postcodeTrail: '900288 → 900108',
    window: 'Completed at 11:09 WAT',
    activeStep: 3,
    evidence: {
      actor: 'KuCourier · Ibrahim S.',
      location: '3rd Avenue, Gwarinpa',
      timestamp: '11:09 WAT · GPS + OTP',
      proof: 'Recipient PIN verified',
    },
  },
};

function buildPreviewForCode(rawCode: string): TrackingPreview {
  const normalized = rawCode.trim().toUpperCase();
  const formatted = normalized.startsWith('KM')
    ? normalized.startsWith('KM-')
      ? normalized
      : `KM-${normalized.slice(2)}`
    : `KM-${normalized}`;

  if (sampleShipments[formatted]) {
    return sampleShipments[formatted];
  }

  return {
    code: formatted,
    headline: 'Your delivery is moving.',
    subline:
      'Assigned to a local Kunemi route segment. Live handoff scans update as the parcel moves between nodes.',
    origin: 'Ikeja Dispatch (100271)',
    destination: 'Victoria Island (106104)',
    postcodeTrail: '100271 → 101212 → 106104',
    window: 'Estimated 2–3 hours',
    activeStep: 1,
    evidence: {
      actor: 'Kunemi Sort Hub · Lagos Mainland',
      location: 'Postcode segment 101212',
      timestamp: 'Scanned · Route locked',
      proof: 'Chain of custody active',
    },
  };
}

const timelineSteps = [
  ['Order collected', 'Your retailer or sender has handed the parcel to the network.'],
  ['Sorted by postcode', 'Kunemi groups the shipment into the right local corridor.'],
  ['On the move', 'A KuDriver or KuCourier is carrying it toward your neighbourhood.'],
  ['Ready for you', 'Delivered to your door or checked into a nearby KuStop.'],
];

export default function TrackClient() {
  const [code, setCode] = useState('');
  const [preview, setPreview] = useState<TrackingPreview | null>(null);
  const [error, setError] = useState('');

  const handleTrack = (raw: string) => {
    const normalized = raw.trim().toUpperCase();
    if (!/^(KM[- ]?)?[A-Z0-9]{5,}$/i.test(normalized)) {
      setPreview(null);
      setError('Enter a delivery code with at least 5 characters, like KM-7Q4N2.');
      return;
    }
    setError('');
    const result = buildPreviewForCode(normalized);
    setCode(result.code);
    setPreview(result);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleTrack(code);
  };

  const activeIndex = preview ? preview.activeStep : 0;

  return (
    <SiteFrame>
      <section className="section section-dark track-section page-hero-space" aria-labelledby="track-heading">
        <div className="container-wide track-grid">
          <div className="route-status">
            <span className="section-index">01 / Track a delivery</span>
            <h1 id="track-heading" className="page-title page-title-light">
              No mystery.
              <br />
              Just <em>movement.</em>
            </h1>
            <p className="page-copy page-copy-light">
              A Kumove update tells you what happened, what is happening and what comes next. Put your feet up
              — we will bring the useful details.
            </p>
            <div className="status-timeline">
              {timelineSteps.map(([title, copy], index) => {
                const isCompletedOrActive = index <= activeIndex;
                return (
                  <div
                    className={`status-step ${isCompletedOrActive ? 'active' : ''}`}
                    key={title}
                  >
                    <span className="status-marker">
                      {isCompletedOrActive ? <Check size={15} /> : index + 1}
                    </span>
                    <div>
                      <h4>{title}</h4>
                      <p>{copy}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* shadcn Card for Track Form */}
          <Card className="relative z-10 w-full max-w-[460px] justify-self-stretch lg:justify-self-end rounded-3xl border border-border/80 bg-card p-6 sm:p-8 text-foreground shadow-xl">
            <CardHeader className="p-0 pb-5">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline" className="font-mono-brand text-[10px] uppercase tracking-widest text-secondary border-secondary/40">
                  Route preview
                </Badge>
                {preview && (
                  <Badge className="font-mono-brand text-[10px] uppercase tracking-wider bg-accent text-accent-foreground">
                    {preview.code}
                  </Badge>
                )}
              </div>
              <CardTitle className="font-display pt-3 text-2xl sm:text-3xl tracking-tight text-foreground">
                Find your delivery
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground pt-1">
                Preview the Kumove tracking experience with a delivery code. It usually starts with KM.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-0">
              {preview ? (
                <div className="space-y-4">
                  <div
                    className="rounded-2xl border border-secondary/30 bg-accent/35 p-4 text-sm text-accent-foreground"
                    role="status"
                    data-testid="status-track-success"
                  >
                    <div className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                      <div>
                        <strong className="block font-semibold text-foreground">
                          {preview.headline}
                        </strong>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {preview.subline}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-2.5 rounded-2xl border border-border/80 bg-background/70 p-4 text-xs">
                    <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5 text-secondary" />
                        Corridor
                      </span>
                      <span className="font-mono-brand font-semibold text-foreground">
                        {preview.postcodeTrail}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Clock3 className="h-3.5 w-3.5 text-secondary" />
                        Window
                      </span>
                      <span className="font-semibold text-foreground">{preview.window}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <PackageCheck className="h-3.5 w-3.5 text-secondary" />
                        Latest actor
                      </span>
                      <span className="font-semibold text-foreground text-right">
                        {preview.evidence.actor}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <ShieldCheck className="h-3.5 w-3.5 text-secondary" />
                        Evidence
                      </span>
                      <span className="font-mono-brand text-secondary text-right">
                        {preview.evidence.proof}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full rounded-full py-6 font-semibold"
                    onClick={() => {
                      setPreview(null);
                      setCode('');
                    }}
                    data-testid="button-track-another"
                  >
                    Track another delivery
                  </Button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="tracking-code"
                      className="form-label mb-2 block text-xs font-mono-brand tracking-widest text-muted-foreground uppercase"
                    >
                      Delivery code
                    </label>
                    <Input
                      id="tracking-code"
                      className="h-12 rounded-xl font-mono-brand uppercase text-base tracking-wider bg-background border-border/80 focus-visible:ring-secondary"
                      value={code}
                      onChange={(event) => {
                        setCode(event.target.value);
                        setError('');
                      }}
                      placeholder="e.g. KM-7Q4N2"
                      autoComplete="off"
                      data-testid="input-tracking-code"
                    />
                    {error && (
                      <p
                        className="form-error mt-2 text-xs font-medium text-destructive"
                        role="alert"
                        data-testid="status-track-error"
                      >
                        {error}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <span className="block font-mono-brand text-[10px] uppercase tracking-wider text-muted-foreground">
                      Try a sample route
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {Object.keys(sampleShipments).map((sampleCode) => (
                        <button
                          key={sampleCode}
                          type="button"
                          onClick={() => handleTrack(sampleCode)}
                          className="rounded-full border border-border bg-muted/70 px-3 py-1.5 font-mono-brand text-[11px] font-medium text-foreground transition-colors hover:border-secondary hover:bg-secondary/10 hover:text-secondary cursor-pointer"
                        >
                          {sampleCode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full rounded-full py-6 text-sm font-bold shadow-md hover:shadow-lg transition-all"
                    data-testid="button-submit-tracking"
                  >
                    Show my delivery <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              )}

              <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
                <CircleHelp className="h-3.5 w-3.5" />
                <span>Need a hand?</span>
                <a href="mailto:hello@kumove.city" className="font-semibold text-foreground underline hover:text-secondary">
                  Contact support
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container-wide feature-band">
          <div>
            <span className="section-index">02 / Delivery evidence</span>
            <h2 className="section-title">The route is more than a blue dot.</h2>
          </div>
          <p className="page-copy">
            Kunemi keeps a time-stamped event trail across addresses, hubs, KuStops, KuDrivers and KuCouriers.
            That gives customers a useful update, not just a map that says "somewhere on the way".
          </p>
        </div>
      </section>
    </SiteFrame>
  );
}
