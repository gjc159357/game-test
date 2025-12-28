import Head from 'next/head'

const jobs = [
  {id:1, title:'前端工程师', location:'北京', type:'全职', desc:'负责企业官网与产品前端开发，熟悉 React/Next.js。'},
  {id:2, title:'后端工程师', location:'上海', type:'全职', desc:'负责 API 与系统架构，熟悉 Node.js / PostgreSQL。'},
  {id:3, title:'产品经理', location:'远程', type:'全职', desc:'负责需求调研与产品规划，有企业服务经验优先。'}
]

export default function Careers(){
  return (
    <>
      <Head>
        <title>加入我们</title>
        <meta name="description" content="加入我们：职位列表、岗位职责与在线投递入口（示例）。" />
      </Head>
      <div className="max-w-6xl mx-auto py-16 px-4">
        <h1 className="text-3xl font-bold mb-6">加入我们</h1>
        <p className="text-gray-600 mb-6">我们欢迎优秀人才加入，共同成长。以下为部分招聘岗位示例：</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map(j=> (
            <div key={j.id} className="bg-white p-6 rounded shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{j.title}</h3>
                  <div className="text-sm text-gray-500">{j.location} • {j.type}</div>
                </div>
                <div>
                  <button className="bg-brand text-white px-4 py-2 rounded">立即投递</button>
                </div>
              </div>
              <p className="text-gray-600 mt-4">{j.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
