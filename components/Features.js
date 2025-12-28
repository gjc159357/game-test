const items = [
  { title: '专业技术团队', desc: '多年行业经验，交付保证。'},
  { title: '严格质量把控', desc: '流程化质量管理，稳定可靠。'},
  { title: '快速响应服务', desc: '7x24 客服支持与技术响应。'},
  { title: '持续产品创新', desc: '不断迭代，满足业务演进。'}
]

export default function Features(){
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((it)=> (
        <div key={it.title} className="bg-white p-6 rounded shadow hover:shadow-md transition-transform hover:-translate-y-1">
          <div className="h-12 w-12 bg-brand rounded-full mb-4"></div>
          <h3 className="font-semibold mb-2">{it.title}</h3>
          <p className="text-sm text-gray-600">{it.desc}</p>
        </div>
      ))}
    </div>
  )
}
