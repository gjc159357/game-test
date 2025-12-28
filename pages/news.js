import Head from 'next/head'

const sample = [
  {id:1, title:'公司获得行业奖项', date:'2025-10-12', summary:'公司在行业评选中获得重要奖项，表彰在技术创新方面的贡献。'},
  {id:2, title:'发布新版产品矩阵', date:'2025-08-03', summary:'新版产品增加了多项企业级能力，提升了稳定性与扩展性。'},
  {id:3, title:'签署战略合作', date:'2025-05-20', summary:'与多家生态伙伴达成合作，共同推动行业解决方案落地。'}
]

export default function News(){
  return (
    <>
      <Head>
        <title>新闻中心</title>
        <meta name="description" content="公司新闻与行业资讯，包含最新动态与媒体报道。" />
      </Head>
      <div className="max-w-6xl mx-auto py-16 px-4">
        <h1 className="text-3xl font-bold mb-6">新闻中心</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sample.map(item=> (
            <article key={item.id} className="bg-white p-4 rounded shadow-sm">
              <div className="text-sm text-gray-500">{item.date}</div>
              <h3 className="font-semibold mt-2">{item.title}</h3>
              <p className="text-gray-600 text-sm mt-2">{item.summary}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="/news" className="text-accent">查看更多新闻 →</a>
        </div>
      </div>
    </>
  )
}
