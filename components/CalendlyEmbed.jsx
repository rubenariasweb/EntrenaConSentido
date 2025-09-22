'use client'

export default function CalendlyEmbed({ url }) {
  return (
    <div className="mt-4">
      <iframe
        src={url}
        width="100%"
        height="600"
        frameBorder="0"
        scrolling="no"
        title="Calendly"
      ></iframe>
    </div>
  )
}
