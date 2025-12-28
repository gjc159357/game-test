export default function Timeline(){
  const events = [
    {year: '2018', title: '公司成立', desc: '公司在行业关键节点成立，专注企业级产品与服务。'},
    {year: '2020', title: '首个大型项目交付', desc: '为行业客户交付端到端解决方案，获得客户高度认可。'},
    {year: '2022', title: '产品矩阵扩展', desc: '推出多款行业解决方案，覆盖金融、制造、零售等领域。'},
    {year: '2024', title: '战略合作与规模化', desc: '建立多个生态合作伙伴，服务规模持续扩大。'}
  ]

  return (
    <div className="border-l-2 border-gray-200 pl-6">
      {events.map((e)=> (
        <div key={e.year} className="mb-6 relative">
          <div className="absolute -left-8 top-0 w-6 h-6 bg-brand rounded-full"></div>
          <div className="text-sm text-gray-500">{e.year}</div>
          <div className="font-semibold text-lg">{e.title}</div>
          <div className="text-gray-600">{e.desc}</div>
        </div>
      ))}
    </div>
  )
}
