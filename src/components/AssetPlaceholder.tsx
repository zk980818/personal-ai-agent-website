import { Image, Video } from "lucide-react";

type AssetPlaceholderProps = {
  label: string;
  kind?: "image" | "video";
  className?: string;
};

export default function AssetPlaceholder({ label, kind = "image", className = "" }: AssetPlaceholderProps) {
  const Icon = kind === "video" ? Video : Image;

  return (
    <div className={`asset-placeholder ${className}`}>
      <Icon aria-hidden="true" size={22} />
      <span>{label}</span>
    </div>
  );
}
