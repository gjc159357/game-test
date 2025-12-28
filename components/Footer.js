export default function Footer(){
  return (
    <footer className="bg-gray-100 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-gray-600">
        <div className="flex flex-col md:flex-row justify-between">
          <div>
            <div className="font-bold text-brand">公司Logo</div>
            <div className="mt-2">地址：示例地址 • 电话：010-00000000 • 邮箱：info@example.com</div>
          </div>
          <div className="mt-4 md:mt-0">
            <div>快速链接</div>
            <div className="flex gap-4 mt-2">
              <a href="/products">产品</a>
              <a href="/about">关于我们</a>
              <a href="/news">新闻</a>
            </div>
          </div>
        </div>
        <div className="text-xs text-gray-500 mt-6">© {new Date().getFullYear()} 公司名称。备案/版权信息。</div>
      </div>
    </footer>
  )
}
