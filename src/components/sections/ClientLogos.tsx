import Image from "next/image";
import { clients } from "@/content/home";

/**
 * Logo Targów Kielce jest w Figmie złożone z trzech warstw (sygnet, wordmark, podpis).
 * Odtwarzamy dokładnie ten układ — proporcje warstw pochodzą z inset-ów w makiecie.
 */
function TargiKielceLogo() {
  return (
    <div
      className="relative h-8 w-[142px] lg:h-10 lg:w-[178px]"
      role="img"
      aria-label="Targi Kielce"
    >
      <Image
        src="/img/client-tk-2.svg"
        alt=""
        width={38}
        height={38}
        className="absolute left-0 top-0 h-[95.34%] w-[21.53%]"
      />
      <Image
        src="/img/client-tk-1.svg"
        alt=""
        width={133}
        height={24}
        className="absolute left-[25.33%] top-[5.52%] h-[60.84%] w-[74.67%]"
      />
      <Image
        src="/img/client-tk-3.svg"
        alt=""
        width={133}
        height={10}
        className="absolute left-[25.42%] top-[75.32%] h-[24.68%] w-[74.49%]"
      />
    </div>
  );
}

export default function ClientLogos() {
  const [, mtp, polsat, cityfit, mww] = clients.logos;
  const simple = [mtp, polsat, cityfit, mww];

  return (
    <section aria-label="Nasi klienci" className="bg-white">
      <div className="container-page flex flex-col gap-8 py-10 md:py-12 lg:flex-row lg:items-center lg:gap-16">
        <p className="whitespace-pre-line text-base font-medium leading-7 text-gray-400 lg:w-80 lg:shrink-0 lg:text-xl lg:leading-8">
          {clients.lead}
        </p>

        <ul className="flex flex-wrap items-center gap-x-8 gap-y-6 sm:gap-x-12 lg:flex-1 lg:justify-end lg:gap-14">
          <li className="grayscale transition duration-200 hover:grayscale-0">
            <TargiKielceLogo />
          </li>
          {simple.map((logo) => (
            <li key={logo.alt} className="grayscale transition duration-200 hover:grayscale-0">
              <Image
                src={logo.src as string}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}                className="h-8 w-auto object-contain lg:h-10"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
