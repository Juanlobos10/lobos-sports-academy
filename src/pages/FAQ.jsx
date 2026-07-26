import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";
import FAQItem from "../components/FAQItem";

const FAQS = [
  {
    question: "¿Cuánto cuesta el servicio?",
    answer:
      "[Completar...] Detallar la estructura de costos del servicio: si es un pago único, por etapas, o un porcentaje sobre la beca conseguida, y qué incluye cada plan.",
  },
  {
    question: "¿Qué nivel de juego se necesita?",
    answer:
      "[Completar...] Especificar el nivel mínimo de competencia esperado (club formativo, liga regional, selección, etc.) y si se evalúan casos por debajo de ese nivel.",
  },
  {
    question: "¿Cuál es la edad mínima para postularse?",
    answer:
      "[Completar...] Indicar la edad mínima y máxima recomendada para iniciar el proceso, y si varía según el tipo de programa (secundaria, community college, universidad de 4 años).",
  },
  {
    question: "¿Se ocupan de la visa?",
    answer:
      "[Completar...] Aclarar el alcance real del acompañamiento en el trámite de visa: qué gestiona la agencia (orientación, documentación) y qué queda en manos del jugador/familia y las autoridades consulares.",
  },
  {
    question: "¿Cuánto dura todo el proceso?",
    answer:
      "[Completar...] Indicar el tiempo estimado desde la evaluación inicial hasta la llegada a Estados Unidos, y qué factores pueden acortar o extender ese plazo.",
  },
];

export default function FAQ() {
  return (
    <div>
      <section className="border-b border-pitch-700 bg-pitch-950">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <Eyebrow>Dudas frecuentes</Eyebrow>
            <h1 className="mt-3 font-display text-4xl uppercase tracking-wide text-white sm:text-5xl">
              Preguntas frecuentes
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-pitch-900">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          <Reveal>
            <div className="flex flex-col divide-y divide-transparent border-b-2 border-dashed border-gold-500/70">
              {FAQS.map((faq) => (
                <FAQItem
                  key={faq.question}
                  question={faq.question}
                  answer={faq.answer}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
