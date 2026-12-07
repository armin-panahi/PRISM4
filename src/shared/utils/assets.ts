import type { ImageSource } from '@/shared/types';

type AssetFolder = 'team' | 'projects' | 'articles';

interface Picture {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

const MIME: Record<string, string> = {
  avif: 'image/avif',
  webp: 'image/webp',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
};

const pictures = import.meta.glob<Picture>(
  '/src/assets/{team,projects,articles}/*.{avif,webp,png,jpg,jpeg}',
  {
    eager: true,
    query: { w: '480;960;1440', format: 'avif;webp;jpg', as: 'picture' },
    import: 'default',
  },
);

export function resolveImage(folder: AssetFolder, id: string): ImageSource | undefined {
  const directPrefix = `/src/assets/${folder}/${id}.`;
  const key = Object.keys(pictures).find((path) => path.startsWith(directPrefix));
  const picture = key ? pictures[key] : undefined;
  if (!picture) return undefined;
  return {
    src: picture.img.src,
    width: picture.img.w,
    height: picture.img.h,
    sources: Object.entries(picture.sources).map(([format, srcSet]) => ({
      type: MIME[format] ?? `image/${format}`,
      srcSet,
    })),
  };
}
