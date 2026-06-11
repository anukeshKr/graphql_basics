import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { gql } from '@apollo/client'


const query = gql`
  query GetTodosWithUsers {
      getTodos {
        id
        title
        completed
        user {
          name
          email
        }
      }
    }
  `

function App() {
  const { data, loading, error } = useQuery(query);

  if (loading) return (
    < div className='h-screen bg-slate-800 flex justify-center pt-10' >
      <h1 className='text-white font-medium'>Loading...</h1>
    </div >
  )

  return (
    <div className='h-screen overflow-y-scroll bg-slate-800 flex justify-center pt-10'>
      <h1 className="text-normal font-extrabold text-blue-500 drop-shadow">
        {JSON.stringify(data)}
      </h1>
    </div>
  )
}

export default App
