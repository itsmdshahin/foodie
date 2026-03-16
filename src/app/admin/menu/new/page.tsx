'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function CreateMenuItem(){

  const supabase = createClient()
  const router = useRouter()

  const [name,setName] = useState('')
  const [price,setPrice] = useState('')
  const [image,setImage] = useState('')

  async function handleSubmit(){

    const {error} = await supabase.from('menu_items').insert({
      name,
      price:Number(price),
      image,
      available:true
    })

    if(!error){
      router.push('/admin/menu')
    }
  }

  return(
    <div className="p-10">

      <h1 className="text-2xl mb-6">Create Menu Item</h1>

      <input
        placeholder="Name"
        className="border p-3 block mb-4"
        onChange={e=>setName(e.target.value)}
      />

      <input
        placeholder="Price"
        className="border p-3 block mb-4"
        onChange={e=>setPrice(e.target.value)}
      />

      <input
        placeholder="Image URL"
        className="border p-3 block mb-4"
        onChange={e=>setImage(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="bg-green-700 text-white px-6 py-3 rounded"
      >
        Create
      </button>

    </div>
  )
}