import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "AIGen: a few words in, a finished draft out";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    title: "A few words in. A finished draft out.",
    subtitle: "AI writing tools for blogs, captions, emails, and more.",
  });
}
