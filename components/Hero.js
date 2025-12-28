export default function Hero(){
  return (
    <section className="bg-gradient-to-r from-white to-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand">引领行业创新，共创美好未来</h1>
          <p className="mt-6 text-gray-700 max-w-lg">专注XX领域多年，服务全球众多客户。我们提供端到端的产品与解决方案，帮助企业高效成长。</p>
          <div className="mt-6 flex gap-4">
            <a href="/products" className="bg-brand text-white px-5 py-3 rounded">了解我们的服务</a>
            <a href="/contact" className="border border-brand text-brand px-5 py-3 rounded">立即联系我们</a>
          </div>
        </div>
        <div className="flex-1">
          <div className="bg-gray-200 h-56 rounded shadow-inner flex items-center justify-center">视觉图/视频占位</div>
        </div>
      </div>
    </section>
  )
}
