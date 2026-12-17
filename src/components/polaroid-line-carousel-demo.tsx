"use client"

import PolaroidLineCarousel from "./ui/polaroid-line-carousel"
import type { PolaroidLineCarouselProps, Slide } from "./ui/polaroid-line-carousel"

/**
 * Um ano de Natal: a pasta public/natal/<year> do projeto e os arquivos dentro dela.
 * Para adicionar um ano novo, crie public/natal/<year>/ com as fotos e acrescente uma entrada aqui.
 */
const YEARS: { year: number; files: string[] }[] = [
  {
    year: 2026,
    files: [
      "2D7A2003.jpg",
      "2D7A2007.jpg",
      "2D7A2011.jpg",
      "2D7A2016.jpg",
      "2D7A2020.jpg",
      "2D7A2030.jpg",
      "2D7A2036.jpg",
      "2D7A2038.jpg",
      "2D7A2048.jpg",
      "2D7A2054.jpg",
      "2D7A2075.jpg",
      "2D7A2077.jpg",
      "2D7A2084.jpg",
      "2D7A2087.jpg",
      "2D7A2096.jpg",
      "2D7A2104.jpg",
      "2D7A2106.jpg",
      "2D7A2113.jpg",
      "2D7A2115.jpg",
      "2D7A2118.jpg",
    ],
  },
]

/**
 * As fotos da família Kawano num varal, ocupando a tela inteira, de todos os Natais. As fotos ficam na pasta
 * public/natal do projeto, uma subpasta por ano; photos troca essa raiz (um basePath do Next.js, um CDN). As
 * outras props vão direto para o carrossel.
 */
export const demoSlides = (photos = "/natal"): Slide[] =>
  YEARS.flatMap(({ year, files }) =>
    files.map((file) => ({ image: `${photos}/${year}/${file}`, title: `Kawano's family ${year}` })),
  )

export default function PolaroidLineCarouselDemo({ photos, ...props }: { photos?: string } & PolaroidLineCarouselProps) {
  return <PolaroidLineCarousel slides={demoSlides(photos)} {...props} />
}
