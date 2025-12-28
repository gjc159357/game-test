import Link from 'next/link'

export default function Navbar(){
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-brand">公司Logo</Link>
        <nav className="hidden md:flex gap-6 items-center">
          <Link href="/" className="text-gray-700">首页</Link>
          <Link href="/about" className="text-gray-700">关于我们</Link>
          <Link href="/products" className="text-gray-700">产品中心</Link>
          <Link href="/solutions" className="text-gray-700">解决方案</Link>
          <Link href="/news" className="text-gray-700">新闻中心</Link>
          <Link href="/careers" className="text-gray-700">加入我们</Link>
          <Link href="/contact" className="bg-brand text-white px-4 py-2 rounded">联系我们</Link>
        </nav>
        <div className="md:hidden">{/* TODO: mobile menu */}</div>
      </div>
    </header>
  )
}
