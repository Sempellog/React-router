import {useParams} from 'react-router-dom'

function UserDetail() {
  const {id} = useParams()
  
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-slate-300">User Detail</h1>
      <p className="text-white mt-2">Showing user with ID: {id}</p>
    </div>
    
    )
}

export default UserDetail