'use client';

import { type FormEvent, useState } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export type KumoveRole = 'business' | 'courier' | 'driver' | 'kustop';

const roleMeta: Record<
  KumoveRole,
  {
    badge: string;
    title: string;
    subtitle: string;
    orgLabel: string;
    orgPlaceholder: string;
    subject: string;
  }
> = {
  business: {
    badge: 'Kumove for business',
    title: 'Connect your checkout to the network.',
    subtitle:
      'Share your store footprint and daily volume. Our partnerships team will map the right local delivery and KuStop options.',
    orgLabel: 'Business or store name',
    orgPlaceholder: 'e.g. Studio Lagos Apparel',
    subject: 'Business partnership',
  },
  courier: {
    badge: 'KuCourier',
    title: 'Ride clearer neighbourhood routes.',
    subtitle:
      'Tell us which neighbourhoods you cover and your preferred delivery windows.',
    orgLabel: 'Vehicle type (bike, bicycle, compact)',
    orgPlaceholder: 'e.g. Dispatch motorbike',
    subject: 'KuCourier interest',
  },
  driver: {
    badge: 'KuDriver',
    title: 'Put your vehicle capacity to work.',
    subtitle:
      'Share your vehicle class and primary Lagos or intercity corridors.',
    orgLabel: 'Vehicle & capacity',
    orgPlaceholder: 'e.g. Panel van · 1.5 tonnes',
    subject: 'KuDriver interest',
  },
  kustop: {
    badge: 'KuStops',
    title: 'Become a neighbourhood collection point.',
    subtitle:
      'Tell us about your shop or storefront and the footfall on your street.',
    orgLabel: 'Shop or space name',
    orgPlaceholder: 'e.g. Surulere Corner Mart',
    subject: 'KuStops interest',
  },
};

type KumoveConnectDialogProps = {
  defaultRole?: KumoveRole;
  buttonLabel: string;
  variant?: 'default' | 'outline';
  testId?: string;
};

export function KumoveConnectDialog({
  defaultRole = 'business',
  buttonLabel,
  variant = 'default',
  testId,
}: KumoveConnectDialogProps) {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<KumoveRole>(defaultRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [area, setArea] = useState('');
  const [detail, setDetail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const current = roleMeta[role];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !area.trim()) {
      setError('Please fill in your name, email or phone, and neighbourhood.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setEmail('');
    setArea('');
    setDetail('');
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText('hello@kumove.city');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:hello@kumove.city?subject=${encodeURIComponent(current.subject)}`;

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) {
          setSubmitted(false);
          setError('');
        }
      }}
    >
      <DialogTrigger asChild>
        <Button
          size="lg"
          variant={variant}
          className="rounded-full px-5 py-4 text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
          data-testid={testId}
        >
          {buttonLabel} <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-3xl border border-border bg-card p-6 sm:p-8 text-foreground shadow-xl max-w-lg">
        <DialogHeader className="text-left">
          <Badge
            variant="secondary"
            className="mb-2 w-fit font-mono-brand text-[10px] uppercase tracking-widest"
          >
            {current.badge}
          </Badge>
          <DialogTitle className="font-display text-2xl tracking-tight text-foreground">
            {current.title}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground pt-1">
            {current.subtitle}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {(Object.keys(roleMeta) as KumoveRole[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setRole(key);
                setSubmitted(false);
              }}
              className={`rounded-full px-3 py-1 font-mono-brand text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                role === key
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-muted/60 text-muted-foreground hover:text-foreground'
              }`}
            >
              {roleMeta[key].badge}
            </button>
          ))}
        </div>

        {submitted ? (
          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3 rounded-2xl border border-secondary/30 bg-accent/40 p-4 text-sm">
              <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold text-foreground">
                  Request noted for {area}
                </strong>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Thanks, {name}. You can also send your details directly to{' '}
                  <span className="font-mono-brand font-semibold text-foreground">
                    hello@kumove.city
                  </span>{' '}
                  to reach the Lagos onboarding desk immediately.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button asChild className="flex-1 rounded-full font-bold">
                <a
                  href={`mailto:hello@kumove.city?subject=${encodeURIComponent(
                    `${current.subject} - ${area}`,
                  )}&body=${encodeURIComponent(
                    `Name: ${name}\nContact: ${email}\nArea/City: ${area}\nDetails: ${detail}`,
                  )}`}
                >
                  <Mail className="mr-2 h-4 w-4" /> Open email draft
                </a>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={resetForm}
                className="rounded-full font-semibold"
              >
                Send another
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block font-mono-brand text-[10px] uppercase tracking-wider text-muted-foreground">
                  Your name
                </label>
                <Input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError('');
                  }}
                  placeholder="Adebayo O."
                  className="h-11 rounded-xl bg-background"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono-brand text-[10px] uppercase tracking-wider text-muted-foreground">
                  Email or phone
                </label>
                <Input
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="you@domain.com"
                  className="h-11 rounded-xl bg-background"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block font-mono-brand text-[10px] uppercase tracking-wider text-muted-foreground">
                  City / neighbourhood
                </label>
                <Input
                  value={area}
                  onChange={(e) => {
                    setArea(e.target.value);
                    setError('');
                  }}
                  placeholder="e.g. Yaba, Lagos"
                  className="h-11 rounded-xl bg-background"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono-brand text-[10px] uppercase tracking-wider text-muted-foreground">
                  {current.orgLabel}
                </label>
                <Input
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder={current.orgPlaceholder}
                  className="h-11 rounded-xl bg-background"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-destructive" role="alert">
                {error}
              </p>
            )}

            <Button
              type="submit"
              className="w-full rounded-full py-5 text-sm font-bold shadow-md"
            >
              Continue with Kumove <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <div className="flex items-center justify-between pt-2 border-t border-border/70 text-xs text-muted-foreground">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-secondary"
              >
                <Mail className="h-3.5 w-3.5" /> hello@kumove.city
              </a>
              <button
                type="button"
                onClick={copyAddress}
                className="inline-flex items-center gap-1 font-mono-brand text-[10px] uppercase tracking-wider hover:text-foreground cursor-pointer"
              >
                {copied ? <Check className="h-3 w-3 text-secondary" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
