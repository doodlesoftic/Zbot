import { cn } from "@/lib/utils";

interface TitleWithMarkerProps {
  text: string;
  highlight?: string;
  dark?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function TitleWithMarker({
  text,
  highlight,
  dark = false,
  as: Tag = "h2",
  className,
}: TitleWithMarkerProps) {
  if (!highlight || !text.includes(highlight)) {
    return <Tag className={className}>{text}</Tag>;
  }

  const index = text.indexOf(highlight);
  const before = text.slice(0, index);
  const after = text.slice(index + highlight.length);

  return (
    <Tag className={className}>
      {before}
      <span className={cn(dark ? "text-lime" : "marker-lime")}>{highlight}</span>
      {after}
    </Tag>
  );
}
