const STEPS = [
  ['Choose a course', 'Compare what each one covers and who can apply. You can also stay undecided.'],
  ['Send your question', 'Leave your name and phone number. Ask about eligibility, documents, fees or dates.'],
  ['Hear from the college', 'Staff use your details only to contact you about admission.'],
];

export function AdmissionSteps({ stacked = false }: { stacked?: boolean }) {
  return (
    <ol className={`grid gap-5 ${stacked ? '' : 'md:grid-cols-3 md:gap-8'}`}>
      {STEPS.map(([title, detail], index) => (
        <li key={title} className="flex gap-4">
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-forest text-xl font-bold text-sun">{index + 1}</span>
          <div>
            <h3 className="pt-1.5 text-xl font-bold text-forest">{title}</h3>
            <p className="mt-1 max-w-[42ch]">{detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
