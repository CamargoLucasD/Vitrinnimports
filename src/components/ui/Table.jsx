function Table({ children, className = '' }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className={`w-full text-left text-sm ${className}`}>{children}</table>
    </div>
  )
}

export default Table
