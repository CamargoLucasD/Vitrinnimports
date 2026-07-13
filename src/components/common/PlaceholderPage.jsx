function PlaceholderPage({ title, description }) {
  return (
    <div className="flex flex-col items-start gap-2 rounded-xl border border-dashed border-gray-200 bg-white p-8">
      <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  )
}

export default PlaceholderPage
