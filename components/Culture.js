export default function Culture(){
  const items = [
    {title: '客户至上', desc: '以客户价值为导向，快速响应、持续交付。'},
    {title: '协作开放', desc: '跨职能协作，共同推动结果落地。'},
    {title: '持续创新', desc: '技术与产品驱动，不断优化方案。'},
    {title: '诚信负责', desc: '承诺可交付，结果可衡量。'}
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {items.map(it=> (
        <div key={it.title} className="bg-white p-4 rounded shadow-sm">
          <div className="font-semibold text-brand mb-2">{it.title}</div>
          <div className="text-gray-600 text-sm">{it.desc}</div>
        </div>
      ))}
    </div>
  )
}
