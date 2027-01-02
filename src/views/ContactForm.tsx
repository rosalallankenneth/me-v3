import { useRef, useState, type FormEvent } from "react";
import { profile } from "@/content/profile";
import { Glyph } from "@/hud/Glyph";

type Delivery = "idle" | "sending" | "sent" | "failed" | "limited";

export function ContactForm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [delivery, setDelivery] = useState<Delivery>("idle");
  const sending = delivery === "sending";
  const sent = delivery === "sent";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || sent) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    for (const [key, value] of fields) {
      if (typeof value === "string") fields.set(key, value.trim());
    }
    setDelivery("sending");
    try {
      const response = await fetch(profile.contactEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fields,
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) {
        setDelivery(response.status === 429 ? "limited" : "failed");
        return;
      }
      const result = await response.json();
      if (result.ok === false || result.errors?.length) {
        setDelivery("failed");
        return;
      }
      form.reset();
      setDelivery("sent");
      dialog.current?.querySelector<HTMLButtonElement>(".close")?.focus();
    } catch {
      setDelivery("failed");
    }
  }

  return (
    <>
      <button
        className="action"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          dialog.current
            ?.querySelector<HTMLInputElement>("input[name=name]")
            ?.focus();
        }}
      >
        <Glyph name="contact" size={18} />
        Email me
      </button>
      <dialog
        className="compose"
        ref={dialog}
        aria-labelledby="compose-title"
        onClose={() => {
          if (sent) setDelivery("idle");
        }}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <div className="compose-heading">
            <Glyph name="contact" size={28} />
            <div>
              <h2 id="compose-title">Email Allan</h2>
              <a href={"mailto:" + profile.email}>{profile.email}</a>
            </div>
            <button
              className="close"
              aria-label="Close email form"
              onClick={() => dialog.current?.close()}
            >
              <Glyph name="close" />
            </button>
          </div>
          {sent ? (
            <div className="compose-sent" role="status">
              <Glyph name="check" size={44} />
              <strong>Message sent</strong>
              Thanks for getting in touch.
            </div>
          ) : (
            <form
              action={profile.contactEndpoint}
              method="post"
              onSubmit={submit}
              onInput={(event) => {
                const field = event.target;
                if (
                  field instanceof HTMLInputElement ||
                  field instanceof HTMLTextAreaElement
                ) {
                  field.setCustomValidity(
                    field.value && !field.value.trim()
                      ? "Enter more than spaces."
                      : "",
                  );
                }
                if (!sending) setDelivery("idle");
              }}
            >
              <input type="text" name="_gotcha" hidden autoComplete="off" />
              <div className="compose-fields">
                <label>
                  Your name
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    readOnly={sending}
                  />
                </label>
                <label>
                  Your email
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    readOnly={sending}
                  />
                </label>
                <label>
                  Subject
                  <input
                    name="subject"
                    required
                    maxLength={150}
                    readOnly={sending}
                  />
                </label>
                <label>
                  Message
                  <textarea
                    name="message"
                    required
                    maxLength={5000}
                    readOnly={sending}
                  />
                </label>
              </div>
              <div className="compose-actions">
                <span
                  aria-live="polite"
                  data-error={
                    delivery === "failed" || delivery === "limited" || undefined
                  }
                >
                  {delivery === "limited"
                    ? "Too many requests. Try later or use the address above."
                    : delivery === "failed"
                      ? "Couldn’t confirm delivery. Try again or email me directly."
                      : "Via Formspree"}
                </span>
                <button className="action" type="submit" disabled={sending}>
                  {sending ? "Sending…" : "Send message"}
                  <Glyph name="next" size={18} />
                </button>
              </div>
            </form>
          )}
        </article>
      </dialog>
    </>
  );
}
