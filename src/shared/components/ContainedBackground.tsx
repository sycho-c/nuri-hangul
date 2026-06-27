type ContainedBackgroundProps = {
  src: string;
  alt?: string;
  dim?: boolean;
};

export function ContainedBackground({
  src,
  alt = "",
  dim = false,
}: ContainedBackgroundProps) {
  return (
    <>
      <div className="absolute inset-0 bg-black" />
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-contain object-center"
        draggable={false}
      />
      {dim ? <div className="absolute inset-0 bg-slate-950/10" /> : null}
    </>
  );
}
