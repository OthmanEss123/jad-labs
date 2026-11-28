"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { BUDGETS, OTHER_SERVICE, TIMELINES, normalizeBrief, validateBrief, type BriefErrors } from "@/lib/brief";
import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/analytics";
import { t } from "@/lib/i18n";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string; validation?: boolean }
  | { kind: "not_configured" };

interface Props {
  services: string[];
  fallbackEmail: string | null;
}

export function BriefForm({ services, fallbackEmail }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [startedAt, setStartedAt] = useState(0);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<BriefErrors>({});
  const [preset, setPreset] = useState("");
  const started = useRef(false);
  const uid = useId();
  const fid = (n: string) => `${uid}-${n}`;

  useEffect(() => {
    // Timestamp + ?service= preset are read after hydration (static page).
    const now = Date.now();
    const s = new URLSearchParams(window.location.search).get("service");
    queueMicrotask(() => {
      setStartedAt(now);
      if (s && services.includes(s)) setPreset(s);
    });
  }, [services]);

  useEffect(() => {
    // Validation errors keep focus on the first invalid field; delivery outcomes move focus to the status message.
    if (status.kind === "error" && status.validation) return;
    if (status.kind !== "idle" && status.kind !== "submitting") statusRef.current?.focus();
  }, [status]);

  const onFirstInput = () => {
    if (!started.current) {
      started.current = true;
      track("contact_start");
    }
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const data = normalizeBrief({ ...raw, consent: fd.get("consent") === "on", startedAt });
    const clientErrors = validateBrief(data, services);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length) {
      setStatus({ kind: "error", message: t.form.fixErrors, validation: true });
      const first = Object.keys(clientErrors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; status?: string; errors?: BriefErrors };
      if (res.ok && body.ok === true) {
        setStatus({ kind: "success" });
        formRef.current?.reset();
        track("form_success");
        return;
      }
      if (body.status === "not_configured") return setStatus({ kind: "not_configured" });
      if (res.status === 429) return setStatus({ kind: "error", message: t.form.rateLimited });
      if (res.status === 422 && body.errors) {
        setErrors(body.errors);
        formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(body.errors)[0]}"]`)?.focus();
        return setStatus({ kind: "error", message: t.form.fixErrors, validation: true });
      }
      setStatus({ kind: "error", message: t.form.serverError });
    } catch {
      setStatus({ kind: "error", message: t.form.networkError });
    }
  }

  const err = (name: keyof BriefErrors) =>
    errors[name] ? (
      <p className="field__error" id={fid(`${name}-err`)}>
        <Icon name="alert" /> {errors[name]}
      </p>
    ) : null;
  const a11y = (name: keyof BriefErrors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? fid(`${name}-err`) : undefined,
  });

  if (status.kind === "success") {
    return (
      <div className="form-status form-status--success" role="status" tabIndex={-1} ref={statusRef}>
        <Icon name="check" />
        <div>
          <p className="display">Brief envoyé</p>
          <p>{t.form.success}</p>
          <button type="button" className="btn btn--ink btn--sm" onClick={() => setStatus({ kind: "idle" })}>
            Envoyer un autre message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} className="brief" noValidate onSubmit={onSubmit} onInput={onFirstInput} aria-describedby={fid("required")}>
      <p id={fid("required")} className="muted brief__req">
        Les champs marqués d’un astérisque (*) sont obligatoires.
      </p>
      <div className="brief__grid">
        <div className="field">
          <label htmlFor={fid("name")}>{t.form.name} *</label>
          <input id={fid("name")} name="name" autoComplete="name" required maxLength={120} {...a11y("name")} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor={fid("company")}>
            {t.form.company} <span className="muted">({t.form.optional})</span>
          </label>
          <input id={fid("company")} name="company" autoComplete="organization" maxLength={160} />
        </div>
        <div className="field">
          <label htmlFor={fid("email")}>{t.form.email} *</label>
          <input id={fid("email")} name="email" type="email" autoComplete="email" required maxLength={200} {...a11y("email")} />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor={fid("phone")}>
            {t.form.phone} <span className="muted">({t.form.optional})</span>
          </label>
          <input id={fid("phone")} name="phone" type="tel" autoComplete="tel" maxLength={30} {...a11y("phone")} />
          {err("phone")}
        </div>
        <div className="field field--full">
          <label htmlFor={fid("service")}>{t.form.service} *</label>
          <select id={fid("service")} name="service" required defaultValue={preset} key={preset} {...a11y("service")}>
            <option value="" disabled>
              Choisir…
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value={OTHER_SERVICE}>{OTHER_SERVICE}</option>
          </select>
          {err("service")}
        </div>
        <div className="field">
          <label htmlFor={fid("budget")}>
            {t.form.budget} <span className="muted">({t.form.optional})</span>
          </label>
          <select id={fid("budget")} name="budget" defaultValue="" {...a11y("budget")}>
            <option value="">Non précisé</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          {err("budget")}
        </div>
        <div className="field">
          <label htmlFor={fid("timeline")}>
            {t.form.timeline} <span className="muted">({t.form.optional})</span>
          </label>
          <select id={fid("timeline")} name="timeline" defaultValue="" {...a11y("timeline")}>
            <option value="">Non précisé</option>
            {TIMELINES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          {err("timeline")}
        </div>
        <div className="field field--full">
          <label htmlFor={fid("message")}>{t.form.message} *</label>
          <textarea
            id={fid("message")}
            name="message"
            rows={6}
            required
            minLength={20}
            maxLength={5000}
            placeholder="Contexte, objectifs, délais, liens utiles…"
            {...a11y("message")}
          />
          {err("message")}
        </div>
        {/* Honeypot: hidden from users and assistive tech */}
        <div className="hp" aria-hidden="true">
          <label htmlFor={fid("website")}>Site web</label>
          <input id={fid("website")} name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="field field--full field--check">
          <input id={fid("consent")} name="consent" type="checkbox" required {...a11y("consent")} />
          <label htmlFor={fid("consent")}>
            {t.form.consent} Voir notre <a href="/confidentialite">politique de confidentialité</a>. *
          </label>
          {err("consent")}
        </div>
      </div>

      <div ref={statusRef} tabIndex={-1} className="brief__status" aria-live="polite">
        {status.kind === "error" ? (
          <p className="form-status form-status--error" role="alert">
            <Icon name="alert" /> {status.message}
          </p>
        ) : null}
        {status.kind === "not_configured" ? (
          <div className="form-status form-status--warn" role="alert">
            <Icon name="info" />
            <div>
              <p>{t.form.notConfigured}</p>
              {fallbackEmail ? (
                <p>
                  Écrivez-nous directement : <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>
                </p>
              ) : (
                <p>Configurez RESEND_API_KEY ou CONTACT_WEBHOOK_URL (voir README) pour activer l’envoi.</p>
              )}
            </div>
          </div>
        ) : null}
      </div>

      <button type="submit" className="btn brief__submit" disabled={status.kind === "submitting"} aria-disabled={status.kind === "submitting"}>
        {status.kind === "submitting" ? t.form.submitting : t.form.submit} <Icon name="arrow" />
      </button>
    </form>
  );
}
