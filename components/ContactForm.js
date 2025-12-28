export default function ContactForm(){
  return (
    <form className="space-y-4 max-w-lg">
      <div>
        <label className="block text-sm text-gray-700">姓名</label>
        <input className="mt-1 w-full border rounded px-3 py-2" placeholder="您的姓名" />
      </div>
      <div>
        <label className="block text-sm text-gray-700">联系电话</label>
        <input className="mt-1 w-full border rounded px-3 py-2" placeholder="手机号/座机" />
      </div>
      <div>
        <label className="block text-sm text-gray-700">电子邮箱</label>
        <input className="mt-1 w-full border rounded px-3 py-2" placeholder="email@example.com" />
      </div>
      <div>
        <label className="block text-sm text-gray-700">留言内容</label>
        <textarea className="mt-1 w-full border rounded px-3 py-2" rows="4" placeholder="请填写您的需求/问题"></textarea>
      </div>
      <div>
        <button type="button" className="bg-brand text-white px-5 py-3 rounded">提交</button>
      </div>
    </form>
  )
}
