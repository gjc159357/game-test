import Head from 'next/head'
import ProductCard from '../components/ProductCard'

const products = [
  {id:1, title:'产品系列A', desc:'高效、稳定的企业级产品解决方案。'},
  {id:2, title:'产品系列B', desc:'灵活扩展，适配多种业务场景。'},
  {id:3, title:'产品系列C', desc:'专注核心能力，提升业务价值。'},
  {id:4, title:'定制方案', desc:'根据客户需求提供定制化开发与集成。'}
]

export default function Products(){
  return (
    <>
      <Head>
        <title>产品中心</title>
        <meta name="description" content="产品中心：展示产品系列、规格与应用场景，支持了解更多与咨询。" />
      </Head>
      <div className="max-w-6xl mx-auto py-16 px-4">
        <h1 className="text-3xl font-bold mb-6">产品中心</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p=> (
            <ProductCard key={p.id} title={p.title} desc={p.desc} />
          ))}
        </div>
      </div>
    </>
  )
}
