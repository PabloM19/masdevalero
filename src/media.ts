import type { ImgHTMLAttributes } from 'react'
import { siteRoot } from './navigation'

export type Photo = {
  name: string
  widths: readonly [number, ...number[]]
  height: number
}

export function media(file: string) {
  return `${siteRoot}media/${file}`
}

export function responsivePhoto(photo: Photo, sizes: string, alt: string): ImgHTMLAttributes<HTMLImageElement> {
  const width = photo.widths[photo.widths.length - 1]

  return {
    src: media(`${photo.name}-${width}.webp`),
    srcSet: photo.widths.map((size) => `${media(`${photo.name}-${size}.webp`)} ${size}w`).join(', '),
    sizes,
    width,
    height: photo.height,
    alt,
  }
}

export const nurseryPhoto: Photo = {
  name: 'vivero',
  widths: [800, 1280, 1600, 2000],
  height: 1125,
}

export const oliveCultivationPhoto: Photo = {
  name: 'olivos-cultivo',
  widths: [720, 1080, 1440],
  height: 960,
}

export const familyPhotos = {
  olivos: { name: 'olivos', widths: [768, 1280], height: 853 },
  palmeras: { name: 'palmeras', widths: [720, 1000], height: 1250 },
  yuccas: { name: 'yuccas', widths: [720, 1000], height: 1250 },
  otras: { name: 'arbustos', widths: [768, 1280], height: 769 },
} as const satisfies Record<string, Photo>

export type Family = keyof typeof familyPhotos
export const families = Object.keys(familyPhotos) as Family[]

export const nurseryScenes = ['cultivo', 'seleccion', 'preparacion'] as const
export type NurseryScene = (typeof nurseryScenes)[number]

export const nurseryPhotos = {
  cultivo: { name: 'cultivo', widths: [768, 1200, 1600], height: 1200 },
  seleccion: { name: 'seleccion', widths: [480, 800, 1200], height: 649 },
  preparacion: { name: 'preparacion-olivo', widths: [480, 800, 1200], height: 800 },
} as const satisfies Record<NurseryScene, Photo>
