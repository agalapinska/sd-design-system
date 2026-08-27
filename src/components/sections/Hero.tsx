import Image from "next/image";
import Button from "@/components/ui/Button";
import { contact } from "@/content/site";
import { hero } from "@/content/home";

const photoFrame =
  "relative overflow-hidden rounded-2xl border border-white shadow-photo";

export default function Hero() {
  const [main, side1, side2] = hero.images;

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Mapa świata — dekoracja tła. Na telefonie mocniej przygaszona, żeby nie zakłócała tekstu. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/img/world-map.svg"
          alt=""
          fill
          priority
          className="scale-[1.8] object-cover object-center opacity-40 sm:scale-125 lg:scale-100 lg:object-right"
        />
      </div>

      <div className="container-page relative section-y lg:flex lg:min-h-[700px] lg:items-center">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,720px)_minmax(0,1fr)] lg:gap-10">
          <div className="flex flex-col gap-6 lg:gap-10">
            <Image
              src={hero.euBadge.src}
              alt={hero.euBadge.alt}
              width={hero.euBadge.width}
              height={hero.euBadge.height}
              className="h-[26px] w-auto self-start lg:h-[34px]"
            />

            <div className="flex flex-col gap-4 lg:gap-7">
              <div className="flex flex-col gap-3 lg:gap-4">
                <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-gray-900 sm:text-[40px] lg:text-[56px] lg:leading-[64px]">
                  {hero.headline.before}
                  <span className="text-brand-700">{hero.headline.highlight}</span>
                  {hero.headline.after}
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-gray-600 lg:text-xl lg:leading-8">
                  {hero.lead}
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:gap-6 lg:gap-8 lg:pt-4">
                <Button href={`tel:${contact.phoneRaw}`}>Zadzwoń</Button>
                <Button href="/kontakt" variant="secondary">
                  Zapytaj o ofertę
                </Button>
              </div>
            </div>
          </div>

          {/* Zdjęcia — na telefonie kompaktowy układ 2-kolumnowy, na desktopie jak w makiecie. */}
          <div className="flex gap-3 sm:gap-4 lg:h-[532px] lg:items-center lg:gap-6">
            <div className={`${photoFrame} aspect-[320/396] flex-[3] lg:h-[396px] lg:w-[320px] lg:flex-none`}>
              <Image
                src={main.src}
                alt={main.alt}
                fill
                sizes="(max-width: 1024px) 80vw, 700px"
                /* kadr jak w makiecie — zbliżenie na kartę przy czytniku */
                className="object-cover object-[41%_55%]"
                priority
              />
            </div>
            <div className="flex flex-[2] flex-col gap-3 sm:gap-4 lg:h-[532px] lg:w-[200px] lg:flex-none lg:justify-between lg:gap-0">
              <div className={`${photoFrame} aspect-[200/280] lg:h-[280px] lg:w-[200px]`}>
                <Image
                  src={side1.src}
                  alt={side1.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 420px"
                  className="object-cover"
                />
              </div>
              <div className={`${photoFrame} aspect-[200/220] lg:h-[220px] lg:w-[200px]`}>
                <Image
                  src={side2.src}
                  alt={side2.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 420px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
