import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { type PhaseId } from "@/lib/copy";
import { useLanguage } from "@/lib/language";

const STORAGE_KEY = "ecohostay-applications";

type Application = {
  phase: PhaseId;
  name: string;
  email: string;
  arrival: string;
  source: string;
  duration: string;
  message: string;
  createdAt: string;
};

function persist(entry: Application) {
  const existing = window.localStorage.getItem(STORAGE_KEY);
  const list: Application[] = existing ? (JSON.parse(existing) as Application[]) : [];
  list.push(entry);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function ApplyForm({ phase }: { phase: PhaseId }) {
  const { t } = useLanguage();
  const f = t.apply.fields;
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    persist({
      phase,
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      arrival: String(data.get("arrival") ?? ""),
      source: String(data.get("source") ?? ""),
      duration: String(data.get("duration") ?? ""),
      message: String(data.get("message") ?? ""),
      createdAt: new Date().toISOString(),
    });
    window.setTimeout(() => setStatus("done"), 400);
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl bg-surface p-8 shadow-(--shadow-border) sm:p-10">
        <p className="font-mono text-xs tracking-wide text-primary uppercase">
          {phase.toUpperCase()}
        </p>
        <h2 className="mt-3 font-display text-3xl leading-tight">{t.apply.received}</h2>
        <p className="mt-4 max-w-md text-muted">{t.apply.receivedBody}</p>
        <Button className="mt-8" type="button" onClick={() => setStatus("idle")}>
          {t.apply.another}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl bg-surface p-6 shadow-(--shadow-border) sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={f.name} htmlFor={`${phase}-name`}>
          <Input id={`${phase}-name`} name="name" required autoComplete="name" />
        </Field>
        <Field label={f.email} htmlFor={`${phase}-email`}>
          <Input
            id={`${phase}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
          />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={f.arrival} htmlFor={`${phase}-arrival`}>
          <Input id={`${phase}-arrival`} name="arrival" type="date" required />
        </Field>
        {phase === "work" ? (
          <Field label={f.duration} htmlFor={`${phase}-duration`}>
            <Input
              id={`${phase}-duration`}
              name="duration"
              placeholder={f.durationHint}
              required
            />
          </Field>
        ) : (
          <Field label={f.source} htmlFor={`${phase}-source`}>
            <Input id={`${phase}-source`} name="source" />
          </Field>
        )}
      </div>
      {phase === "work" ? (
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium">{f.source}</legend>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["workaway", f.sourceWorkaway],
                ["wwoof", f.sourceWwoof],
                ["other", f.sourceOther],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-md border border-border bg-bg px-4 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground"
              >
                <input
                  type="radio"
                  name="source"
                  value={value}
                  required
                  className="sr-only"
                  defaultChecked={value === "workaway"}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <Field label={f.message} htmlFor={`${phase}-message`}>
        <Textarea
          id={`${phase}-message`}
          name="message"
          required
          minLength={20}
          placeholder={f.messageHint}
        />
      </Field>
      <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
        {status === "sending" ? t.apply.sending : t.apply.submit}
      </Button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
