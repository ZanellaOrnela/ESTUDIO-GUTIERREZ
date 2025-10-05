export default function Watermark({ src = '/ChatGPT Image Oct 5, 2025, 03_05_30 PM.png', opacity = 0.05 }: { src?: string; opacity?: number }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
      style={{ opacity }}
    >
      <div
        className="bg-center bg-no-repeat bg-contain grayscale"
        style={{ backgroundImage: `url('${src}')`, width: '80%', maxWidth: 960, height: 480 }}
      />
    </div>
  )
}


