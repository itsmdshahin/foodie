'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function CreateCategory(){

  const supabase = createClient()
  const router = useRouter()

  const [name,setName] = useState('')
  const [description,setDescription] = useState('')

  async function handleCreate(){

    const {error} = await supabase
      .from('categories')
      .insert({ name, description })

    if(error){
      toast.error('Failed')
    }else{
      toast.success('Category created')
      router.push('/admin/menu')
    }
  }

  return(
    <div className="p-10 max-w-xl">

      <h1 className="text-2xl font-bold mb-6">Create Category</h1>

      <input
        className="border p-3 w-full mb-4"
        placeholder="Category Name"
        onChange={e=>setName(e.target.value)}
      />

      <textarea
        className="border p-3 w-full mb-4"
        placeholder="Description"
        onChange={e=>setDescription(e.target.value)}
      />

      <button
        onClick={handleCreate}
        className="bg-[#2D5016] text-white px-6 py-3 rounded-xl"
      >
        Create
      </button>

    </div>
  )
}