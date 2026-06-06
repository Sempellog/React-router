import {Link} from 'react-router-dom'

function Home(){
  const users = [
    {id: 1, name: "Ali"},
    {id: 2, name: "Sarah"},
    {id: 3, name: "John"}
    ]
  
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-slate-300 mb-6">Home Page</h1>
      <div className="flex flex-col gap-4">{users.map(user => (
      <Link key={user.id} to={`/users/${user.id}`} className="bg-white p-4 rounded shadow hover:shadow-md">
        {user.name}
      </Link> 
      ))}
      </div>
    </div>
  )
}
export default Home