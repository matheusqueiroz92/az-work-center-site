import Image from "next/image";

/* Uma ilustração por etapa, na ordem de `homeMethod.steps`. */
export const processMarks = [
  "/media/home/metodo-entender.webp",
  "/media/home/metodo-definir.webp",
  "/media/home/metodo-construir.webp",
  "/media/home/metodo-evoluir.webp",
] as const;

function ProcessMark({ src, sizes }: { src: string; sizes: string }) {
  return (
    <Image
      src={src}
      width={720}
      height={520}
      alt=""
      aria-hidden="true"
      draggable={false}
      loading="lazy"
      sizes={sizes}
    />
  );
}

export function ProcessNarrative() {
  return (
    <div
      data-process-narrative=""
      aria-hidden="true"
      className="pointer-events-none"
    >
      {processMarks.map((src) => (
        <ProcessMark
          key={src}
          src={src}
          sizes="(min-width: 80rem) 19rem, (min-width: 64rem) 23vw, 1px"
        />
      ))}
    </div>
  );
}

export function ProcessStationMark({ index }: { index: number }) {
  const src = processMarks[index];

  if (!src) {
    return null;
  }

  return (
    <div
      data-process-mark={String(index + 1)}
      aria-hidden="true"
      className="pointer-events-none"
    >
      <ProcessMark src={src} sizes="(min-width: 64rem) 1px, 15rem" />
    </div>
  );
}
