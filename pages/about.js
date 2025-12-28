import Head from 'next/head'
import Timeline from '../components/Timeline'
import Culture from '../components/Culture'

export default function About() {
  return (
    <>
      <Head>
        <title>关于我们</title>
        <meta name="description" content="公司简介：专注行业多年，提供端到端企业级产品与解决方案。" />
      </Head>

      <div className="max-w-6xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold text-brand mb-6">关于我们</h1>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">公司简介</h2>
          <p className="text-gray-700 leading-relaxed">我们是一家致力于为企业提供专业化产品与解决方案的高科技公司。自成立以来，公司始终以客户为中心，通过技术创新与服务能力的持续提升，帮助客户实现数字化转型与业务增长。我们的服务覆盖产品策划、研发、交付与运维等全生命周期，拥有丰富的行业实践经验与成熟的解决方案库。</p>
          <p className="text-gray-700 leading-relaxed mt-4">公司注重人才培养与组织协同，汇聚了行业专家、技术工程师与交付顾问，建立了严格的质量管控与项目管理流程，确保交付的稳定性与可扩展性。我们已与多家大型企业形成长期合作关系，并在金融、制造、零售与互联网等领域积累了成功案例。</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">愿景与使命</h2>
          <p className="text-gray-700 leading-relaxed">愿景：成为受信赖的行业级解决方案提供商，助力客户持续成长。使命：以技术与服务驱动客户价值，推动行业数字化变革。</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">发展历程</h2>
          <Timeline />
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">企业文化</h2>
          <Culture />
        </section>
      </div>
    </>
  )
}
