import PolaroidLineCarouselDemo from "@/components/polaroid-line-carousel-demo"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ""

export default function Home() {
  return <PolaroidLineCarouselDemo photos={`${basePath}/natal`} />
}
