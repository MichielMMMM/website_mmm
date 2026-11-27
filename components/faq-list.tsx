import { frequentlyAskedQuestions } from "@/lib/marketing-content";

export function FaqList() {
  return (
    <div className="divide-y divide-[#dfe7e4] border-y border-[#dfe7e4]">
      {frequentlyAskedQuestions.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-lg font-medium text-[#172b48] marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5b9990]">
            {item.question}
            <span aria-hidden="true" className="shrink-0 text-xl text-[#5b9990] transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#52657a]">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
