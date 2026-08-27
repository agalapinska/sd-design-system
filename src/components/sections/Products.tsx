import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Tag from "@/components/ui/Tag";
import { products } from "@/content/home";

export default function Products() {
  return (
    <section id="oferta" className="bg-white">
      <div className="container-page section-y flex flex-col gap-10 lg:gap-16">
        <div className="flex max-w-3xl flex-col gap-3 lg:gap-4">
          <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-gray-800 sm:text-[36px] lg:text-[48px]">
            {products.title}
          </h2>
          <p className="text-base leading-7 text-gray-600 lg:text-xl lg:leading-8">
            {products.lead}
          </p>
        </div>

        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {products.items.map((item) => (
            <li key={item.href} className="group flex flex-col gap-5">
              <Link href={item.href} className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 304px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold leading-6 text-gray-900 lg:text-xl">
                    <Link href={item.href} className="hover:text-brand-700">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-6 text-gray-600 lg:text-base">
                    {item.text.map((part, i) =>
                      part.strong ? (
                        <strong key={i} className="font-bold text-gray-800">
                          {part.text}
                        </strong>
                      ) : (
                        <span key={i}>{part.text}</span>
                      ),
                    )}
                  </p>
                </div>

                {/* Tagi opisują typ obiektu, na którym sprawdza się dane urządzenie. */}
                <ul className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li key={tag}>
                      <Tag>{tag}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-6">
          <hr className="border-gray-100" />
          <Button href={products.cta.href} size="md" className="self-start">
            {products.cta.label}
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
