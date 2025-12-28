export default function ProductCard({title, desc}){
  return (
    <div className="bg-white p-6 rounded shadow hover:shadow-md transition-transform hover:-translate-y-1">
      <div className="h-40 bg-gray-100 mb-4 rounded"></div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
      <div className="mt-4">
        <a href="/products" className="text-accent">了解更多 →</a>
      </div>
    </div>
  )
}
