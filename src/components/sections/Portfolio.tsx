import Image from "next/image";
import ArrowLink from "@/components/ui/ArrowLink";
import Button from "@/components/ui/Button";
import Tag from "@/components/ui/Tag";
import StatCard from "@/components/sections/StatCard";
import { portfolio } from "@/content/home";

export default function Portfolio() {
  return (
    <section id="realizacje" className="bg-white">
      <div className="container-page section-y flex flex-col gap-10 lg:gap-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-10 lg:px-2">
          <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-gray-800 sm:text-[34px] lg:w-[630px] lg:shrink-0 lg:text-[40px] lg:leading-[48px]">
            {portfolio.title}
          </h2>
          <p className="text-base leading-relaxed text-gray-600 lg:max-w-[640px] lg:text-lg">
            {portfolio.lead}
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-6 lg:gap-10">
          {portfolio.stats.map((stat) => (
            <StatCard key={stat.unit} {...stat} />
          ))}
        </div>

        <ul className="grid gap-10 lg:grid-cols-2">
          {portfolio.cases.map((item) => (
            <li key={item.href} className="flex flex-col gap-5">
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg lg:aspect-[636/320]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 636px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-6">
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-3">
                    <h3 className="text-2xl font-bold leading-[1.3] text-black lg:text-[32px]">
                      {item.title}
                    </h3>
                    <div className="flex flex-col gap-1 text-base leading-relaxed text-black">
                      <p className="font-bold">{item.subtitle}</p>
                      <p>{item.text}</p>
                    </div>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li key={tag}>
                        <Tag>{tag}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>

                <ArrowLink href={item.href}>Przejdź do wpisu</ArrowLink>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-6">
          <hr className="border-gray-200" />
          <Button href={portfolio.cta.href} size="md" className="self-start">
            {portfolio.cta.label}
            <Image
              src="/img/arrow-up-right-white.svg"
              alt=""
              width={20}
              height={20}
              className="size-5"
            />
          </Button>
        </div>
      </div>
    </section>
  );
}
