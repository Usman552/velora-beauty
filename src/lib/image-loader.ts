/** Prefixes image paths with the deployment's base path. Images are pre-sized, so width is unused. */
export default function imageLoader({ src }: { src: string }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
