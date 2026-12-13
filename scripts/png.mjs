import { PNG } from "pngjs"

// Chrome usually writes opaque screenshots. Only omit the alpha channel if
// every pixel is opaque. Keep the original when it already compresses better.
export function compressPng(input) {
  const image = PNG.sync.read(input)
  const transparent = image.data.some((value, i) => i % 4 === 3 && value !== 255)
  let smallest = input
  for (const filterType of [0, -1]) {
    const candidate = PNG.sync.write(image, {
      colorType: transparent ? 6 : 2, filterType, deflateLevel: 9, deflateStrategy: 0,
    })
    if (candidate.length < smallest.length) smallest = candidate
  }
  const check = PNG.sync.read(smallest)
  if (check.width !== image.width || check.height !== image.height || !check.data.equals(image.data)) {
    throw new Error("PNG optimization changed the image")
  }
  return smallest
}
