import { useState } from "react";
import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";
import { CONTACT, whatsappLink } from "../lib/contact";
import { WhatsAppInlineButton } from "../components/WhatsAppButton";

const POSICIONES = [
  "Arquero",
  "Defensor central",
  "Lateral",
  "Volante defensivo",
  "Volante central",
  "Volante ofensivo",
  "Extremo",
  "Delantero",
];

const initialForm = {
  nombre: "",
  edad: "",
  ciudadClub: "",
  posicion: "",
  video: "",
  whatsapp: "",
  email: "",
  mensaje: "",
};

export default function Contacto() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // ------------------------------------------------------------------
    // TODO (integración futura): no hay backend todavía. Acá es donde se
    // debería enviar `form` a un servicio de email (ej. Resend, Formspree,
    // EmailJS) o a un endpoint propio (ej. POST /api/contacto) para
    // notificar a la agencia y/o guardar el lead. Por ahora solo se
    // muestra un mensaje de confirmación en pantalla.
    // ------------------------------------------------------------------
    console.log("Formulario de contacto (sin backend aún):", form);

    setSubmitted(true);
    setForm(initialForm);
  }

  return (
    <div>
      <section className="border-b border-pitch-700 bg-pitch-950">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <Eyebrow>Iniciá tu proceso</Eyebrow>
            <h1 className="mt-3 font-display text-4xl uppercase tracking-wide text-white sm:text-5xl">
              Contacto
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
              Contanos tu perfil y nos ponemos en contacto para arrancar la
              evaluación.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-pitch-900">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
          {/* FORMULARIO */}
          <Reveal>
            <div className="border-t-2 border-dashed border-gold-500 bg-pitch-800/60 p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-gold-400">
                Expediente — Nuevo Postulante
              </p>

              {submitted && (
                <div className="mt-5 border border-turf-500 bg-turf-500/10 p-4">
                  <p className="font-display text-lg uppercase text-turf-300">
                    ¡Recibimos tu información!
                  </p>
                  <p className="mt-1 text-sm text-white/70">
                    Te vamos a contactar a la brevedad por WhatsApp o email
                    para seguir con la evaluación.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Nombre completo" htmlFor="nombre" full>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    value={form.nombre}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </Field>

                <Field label="Edad" htmlFor="edad">
                  <input
                    id="edad"
                    name="edad"
                    type="number"
                    min="10"
                    max="25"
                    required
                    value={form.edad}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </Field>

                <Field label="Ciudad / Club" htmlFor="ciudadClub">
                  <input
                    id="ciudadClub"
                    name="ciudadClub"
                    type="text"
                    required
                    value={form.ciudadClub}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </Field>

                <Field label="Posición" htmlFor="posicion">
                  <select
                    id="posicion"
                    name="posicion"
                    required
                    value={form.posicion}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Seleccioná una posición
                    </option>
                    {POSICIONES.map((pos) => (
                      <option key={pos} value={pos}>
                        {pos}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Link a video / highlights (opcional)" htmlFor="video">
                  <input
                    id="video"
                    name="video"
                    type="url"
                    placeholder="https://..."
                    value={form.video}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </Field>

                <Field label="WhatsApp" htmlFor="whatsapp">
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    required
                    placeholder="+54 9 11 0000-0000"
                    value={form.whatsapp}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </Field>

                <Field label="Email" htmlFor="email" full>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </Field>

                <Field label="Mensaje" htmlFor="mensaje" full>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={4}
                    value={form.mensaje}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </Field>

                <button
                  type="submit"
                  className="col-span-full mt-2 inline-flex items-center justify-center rounded-sm bg-gold-500 px-7 py-4 font-display text-lg uppercase tracking-wide text-pitch-950 transition-colors hover:bg-gold-400"
                >
                  Enviar expediente
                </button>
              </form>
            </div>
          </Reveal>

          {/* TARJETAS DE CONTACTO */}
          <Reveal delay={100}>
            <div className="flex flex-col gap-4">
              <ContactCard label="WhatsApp" value={CONTACT.whatsappDisplay}>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-turf-400 hover:text-turf-300"
                >
                  Abrir chat →
                </a>
              </ContactCard>

              <ContactCard label="Email" value={CONTACT.email}>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-sm text-turf-400 hover:text-turf-300"
                >
                  Enviar email →
                </a>
              </ContactCard>

              <ContactCard label="Instagram" value={CONTACT.instagram}>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-turf-400 hover:text-turf-300"
                >
                  Ver perfil →
                </a>
              </ContactCard>

              <WhatsAppInlineButton className="mt-2 w-full" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

const inputClass =
  "w-full rounded-sm border border-pitch-600 bg-pitch-900 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold-500";

function Field({ label, htmlFor, children, full = false }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label
        htmlFor={htmlFor}
        className="mb-2 block font-mono text-xs uppercase tracking-widest text-white/60"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function ContactCard({ label, value, children }) {
  return (
    <div className="border-t-2 border-dashed border-turf-500 bg-pitch-800/60 p-5">
      <p className="font-mono text-xs uppercase tracking-widest text-turf-400">
        {label}
      </p>
      <p className="mt-1 font-display text-xl uppercase text-white">
        {value}
      </p>
      <div className="mt-2">{children}</div>
    </div>
  );
}
