const base = "https://miva-university.s3.eu-west-2.amazonaws.com/wp-content/uploads";

export default function Logo({ light = false, hubOnly = false }: { light?: boolean; hubOnly?: boolean }) {
  const miva = light
    ? `${base}/2026/10/14152505/Miva-Logo-White-Horizontal-1.png`
    : `${base}/2026/10/13113208/Miva-Logo-Blue-Horizontal-1.png`;
  return (
    <span className="flex items-center gap-2.5 sm:gap-4">
      {!hubOnly && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={miva} alt="Miva Open University" className="h-6 w-auto sm:h-8" />
          <span aria-hidden className={`h-8 w-px ${light ? "bg-white/25" : "bg-navy/15"}`} />
        </>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light ? "/mih-logo-light.png" : "/mih-logo.png"} alt="Miva Innovation Hub" width={1246} height={195} className={`w-auto shrink-0 ${hubOnly ? "h-6 sm:h-7" : "h-[18px] sm:h-6"}`} />
    </span>
  );
}
