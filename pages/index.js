import Head from 'next/head'
import Hero from '../components/Hero'
import Features from '../components/Features'
import ProductCard from '../components/ProductCard'

export default function Home() {
  return (
    <>
      <Head>
        <title>企业官网 — 首页</title>
        <meta name="description" content="企业官网示例 - 引领行业创新，共创美好未来" />
      </Head>

      <Hero />

      <section className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">我们的优势</h2>
        <Features />
      </section>

      <section className="max-w-6xl mx-auto py-12 px-4 bg-gray-50">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">产品中心</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProductCard title="产品系列A" desc="高效、稳定的企业级产品解决方案。" />
          <ProductCard title="产品系列B" desc="灵活扩展，适配多种业务场景。" />
          <ProductCard title="产品系列C" desc="专注核心能力，提升业务价值。" />
        </div>
      </section>
    </>
  )
}
