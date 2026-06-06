import { Link } from 'react-router-dom'

function NotFound(){
  return (
    <div className="p-8 text-center">
      <h1 className="text-6xl font-bold text-gray-300">404</h1>
      <p className="text-xl text-gray-600 mt-4">Page Not Found</p>
      <Link to="/" className="mt-6 inline-block bg-slate-900 text-white px-6 py-2 rounded">Go Home</Link>
    </div>
    )
}

export default NotFound