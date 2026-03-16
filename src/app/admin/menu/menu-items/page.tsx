'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import FoodioTopbar from '@/components/FoodioTopbar'

const PAGE_SIZE = 8

export default function MenuItemsPage() {

  const supabase = createClient()

  const [items,setItems] = useState<any[]>([])
  const [categories,setCategories] = useState<any[]>([])
  const [page,setPage] = useState(1)
  const [count,setCount] = useState(0)

  const [search,setSearch] = useState('')
  const [category,setCategory] = useState('all')

  useEffect(()=>{

    fetchItems()

  },[page,search,category])

  async function fetchItems(){

    let query = supabase
      .from('menu_items')
      .select('*',{count:'exact'})
      .range((page-1)*PAGE_SIZE , page*PAGE_SIZE-1)
      .order('created_at',{ascending:false})

    if(search){
      query = query.ilike('name',`%${search}%`)
    }

    if(category !== 'all'){
      query = query.eq('category',category)
    }

    const {data,count,error} = await query

    if(!error){
      setItems(data || [])
      setCount(count || 0)
    }
  }

  useEffect(()=>{
    supabase.from('categories').select('*').then(res=>{
      setCategories(res.data || [])
    })
  },[])

  const totalPages = Math.ceil(count / PAGE_SIZE)

  return (
    <div className="min-h-screen bg-cream">
      <FoodioTopbar />

      <div className="max-w-6xl mx-auto py-10">

        <h1 className="text-2xl font-bold mb-6">Menu Items</h1>

        <div className="flex gap-3 mb-6">

          <input
            placeholder="Search item..."
            className="border px-4 py-2 rounded-xl"
            value={search}
            onChange={e=>{
              setPage(1)
              setSearch(e.target.value)
            }}
          />

          <select
            className="border px-4 py-2 rounded-xl"
            value={category}
            onChange={e=>{
              setPage(1)
              setCategory(e.target.value)
            }}
          >
            <option value="all">All Categories</option>
            {categories.map(c=>(
              <option key={c.id}>{c.name}</option>
            ))}
          </select>

        </div>

        <div className="grid grid-cols-3 gap-4">

          {items.map(item=>(
            <div key={item.id} className="border p-4 rounded-xl">

              <img
                src={item.image}
                className="h-40 w-full object-cover rounded-lg mb-3"
              />

              <h3 className="font-semibold">{item.name}</h3>

              <p className="text-sm text-gray-500">
                ${item.price}
              </p>

            </div>
          ))}

        </div>

        {/* Pagination */}

        <div className="flex gap-2 mt-8">

          {Array.from({length:totalPages}).map((_,i)=>(
            <button
              key={i}
              onClick={()=>setPage(i+1)}
              className={`px-3 py-1 rounded ${
                page===i+1
                ? 'bg-green-700 text-white'
                : 'bg-gray-200'
              }`}
            >
              {i+1}
            </button>
          ))}

        </div>

      </div>

    </div>
  )
}