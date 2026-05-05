import Image from "next/image";

type AtmosphereProps = {
  src: string;
  label: string;
  align?: "left" | "right" | "wide";
};

export function Atmosphere({ src, label, align = "wide" }: AtmosphereProps) {
  const alignment = {
    left: "mr-auto max-w-3xl",
    right: "ml-auto max-w-3xl",
    wide: "max-w-5xl",
  }[align];

  return (
    <figure className={`mx-auto ${alignment}`} aria-label={label}>
      <Image
        alt=""
        className="aspect-[16/11] w-full object-cover opacity-85"
        height={1100}
        loading="lazy"
        src={src}
        width={1600}
      />
    </figure>
  );
}
