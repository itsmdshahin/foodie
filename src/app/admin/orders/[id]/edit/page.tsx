'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter, useParams } from 'next/navigation'
import { toast } from 'sonner'

export default function EditMenuItem(){

  const supabase = createClient()
  const router = useRouter()
  const { id } = useParams()

  const [loading,setLoading] = useState(true)
  const [name,setName] = useState('')
  const [price,setPrice] = useState('')
  const [image,setImage] = useState('')
  const [description,setDescription] = useState('')

  useEffect(()=>{
    fetchItem()
  },[])

  async function fetchItem(){
    const {data,error} = await supabase
      .from('menu_items')
      .select('*')
      .eq('id',id)
      .single()

    if(error){
      toast.error('Failed to load item')
      router.push('/admin/menu')
      return
    }

    setName(data.name)
    setPrice(data.price)
    setImage(data.image)
    setDescription(data.description || '')

    setLoading(false)
  }

  async function updateItem(){

    const {error} = await supabase
      .from('menu_items')
      .update({
        name,
        price:Number(price),
        image,
        description
      })
      .eq('id',id)

    if(error){
      toast.error('Update failed')
    }else{
      toast.success('Item updated')
      router.push('/admin/menu')
    }
  }

  if(loading) return <div className="p-10">Loading...</div>

  return(
    <div className="p-10 max-w-xl">

      <h1 className="text-2xl font-bold mb-6">Edit Menu Item</h1>

      <input
        className="border p-3 w-full mb-4"
        value={name}
        onChange={e=>setName(e.target.value)}
      />

      <input
        className="border p-3 w-full mb-4"
        value={price}
        onChange={e=>setPrice(e.target.value)}
      />

      <input
        className="border p-3 w-full mb-4"
        value={image}
        onChange={e=>setImage(e.target.value)}
      />

      <textarea
        className="border p-3 w-full mb-4"
        value={description}
        onChange={e=>setDescription(e.target.value)}
      />

      <button
        onClick={updateItem}
        className="bg-[#2D5016] text-white px-6 py-3 rounded-xl"
      >
        Update
      </button>

    </div>
  )
}