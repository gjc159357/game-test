import Head from 'next/head'
import ContactForm from '../components/ContactForm'

export default function Contact(){
  return (
    <>
      <Head>
        <title>联系我们</title>
      </Head>
      <div className="max-w-4xl mx-auto py-16 px-4">
        <h1 className="text-3xl font-bold mb-6">联系我们</h1>
        <p className="text-gray-600 mb-6">公司地址、电话、邮箱与在线留言表单（示例）。</p>

        <div className="bg-white p-6 rounded shadow-sm mb-8">
          <h3 className="font-semibold mb-2">联系信息</h3>
          <div className="text-gray-600">地址：北京市示例区示例路 100 号</div>
          <div className="text-gray-600">电话：010-00000000</div>
          <div className="text-gray-600">邮箱：info@example.com</div>
        </div>

        <ContactForm />
      </div>
    </>
  )
}
