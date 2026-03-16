'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter, useParams } from 'next/navigation'
import { toast } from 'sonner'

export default function EditCategory(){

  const supabase = createClient()
  const router = useRouter()
  const { id } = useParams()

  const [name,setName] = useState('')
  const [description,setDescription] = useState('')
  const [loading,setLoading] = useState(true)

  useEffect(()=>{
    fetchCategory()
  },[])

  async function fetchCategory(){

    const {data,error} = await supabase
      .from('categories')
      .select('*')
      .eq('id',id)
      .single()

    if(error){
      router.push('/admin/menu')
      return
    }

    setName(data.name)
    setDescription(data.description || '')
    setLoading(false)
  }

  async function updateCategory(){

    const {error} = await supabase
      .from('categories')
      .update({ name, description })
      .eq('id',id)

    if(error){
      toast.error('Failed')
    }else{
      toast.success('Updated')
      router.push('/admin/menu')
    }
  }

  if(loading) return <div className="p-10">Loading...</div>

  return(
    <div className="p-10 max-w-xl">

      <h1 className="text-2xl font-bold mb-6">Edit Category</h1>

      <input
        className="border p-3 w-full mb-4"
        value={name}
        onChange={e=>setName(e.target.value)}
      />

      <textarea
        className="border p-3 w-full mb-4"
        value={description}
        onChange={e=>setDescription(e.target.value)}
      />

      <button
        onClick={updateCategory}
        className="bg-[#2D5016] text-white px-6 py-3 rounded-xl"
      >
        Update
      </button>

    </div>
  )
}