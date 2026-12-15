import Image from "next/image";

export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <Image
      src="/replycard.svg"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className="shrink-0"
    />
  );
}
