import Image from "next/image";
import { features } from "@/content/home";

export default function Features() {
  return (
    <section className="bg-white">
      <div className="container-page section-y flex flex-col gap-10 lg:gap-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-16 lg:px-2">
          <h2 className="flex-1 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-gray-800 sm:text-[32px] lg:text-[40px] lg:leading-[48px]">
            {features.title.parts.map((part, i) => (
              <span key={i} className={part.accent ? "text-brand-700" : undefined}>
                {part.text}
              </span>
            ))}
          </h2>
          <p className="flex-1 text-base leading-7 tracking-[0.02em] text-gray-600 lg:text-lg">
            {features.lead}
          </p>
        </div>

        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:px-2">
          {features.items.map((item) => (
            <li key={item.title} className="flex gap-3">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-brand-50 lg:size-20">
                <Image
                  src={item.icon}
                  alt=""
                  width={60}
                  height={60}
                  className="size-12 object-contain lg:size-[60px]"
                />
              </div>
              <div className="flex flex-col gap-2 lg:gap-3">
                <h3 className="text-xl font-medium leading-7 tracking-[-0.015em] text-gray-800 lg:text-2xl">
                  {item.title}
                </h3>
                <p className="text-base leading-6 tracking-[0.02em] text-gray-600">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
