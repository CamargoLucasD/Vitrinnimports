function Card({ children, className = '', padding = true, ...props }) {
  return (
    <section
      className={`rounded-xl border border-gray-200 bg-white shadow-sm ${padding ? 'p-6' : ''} ${className}`}
      {...props}
    >
      {children}
    </section>
  )
}

export default Card
