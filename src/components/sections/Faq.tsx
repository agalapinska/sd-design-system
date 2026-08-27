import { faq } from "@/content/home";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function Faq() {
  return (
    <section id="faq" className="bg-white">
      <div className="container-page section-y flex flex-col gap-8 lg:gap-10">
        <div className="flex max-w-3xl flex-col gap-3 lg:gap-4">
          <h2 className="text-[28px] font-bold leading-[1.2] text-black sm:text-[36px] lg:text-[48px]">
            {faq.title}
          </h2>
          <p className="text-base leading-relaxed text-gray-600 lg:text-lg">{faq.lead}</p>
        </div>

        <dl className="flex flex-col gap-8 lg:gap-12">
          {faq.items.map((item) => (
            <div key={item.question} className="flex flex-col gap-4 lg:gap-6">
              <hr className="border-gray-200" />
              <div className="flex flex-col gap-3 lg:flex-row lg:gap-16">
                <dt className="text-lg font-bold leading-7 text-black lg:w-[500px] lg:shrink-0 lg:text-xl lg:leading-8">
                  {item.question}
                </dt>
                <dd className="flex-1 text-base leading-relaxed text-gray-600 lg:text-lg">
                  {item.answer}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
