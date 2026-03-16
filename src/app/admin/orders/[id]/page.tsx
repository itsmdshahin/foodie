'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useParams } from 'next/navigation'
import FoodioTopbar from '@/components/FoodioTopbar'

export default function OrderDetails(){

  const supabase = createClient()
  const { id } = useParams()

  const [order,setOrder] = useState<any>(null)

  useEffect(()=>{
    fetchOrder()
  },[])

  async function fetchOrder(){

    const {data} = await supabase
      .from('orders')
      .select(`
        *,
        order_items(*),
        user_profiles(full_name,email)
      `)
      .eq('id',id)
      .single()

    setOrder(data)
  }

  if(!order) return <div className="p-10">Loading...</div>

  return(
    <div className="min-h-screen bg-cream">

      <FoodioTopbar />

      <div className="max-w-3xl mx-auto py-10">

        <h1 className="text-2xl font-bold mb-6">
          Order #{order.order_number}
        </h1>

        <div className="bg-white p-6 rounded-xl border">

          <p className="mb-2">
            Customer: {order.user_profiles?.full_name}
          </p>

          <p className="mb-6 text-gray-500">
            {order.user_profiles?.email}
          </p>

          {order.order_items.map((item:any)=>(
            <div key={item.id} className="flex justify-between border-b py-3">

              <span>
                {item.quantity} × {item.menu_item_name}
              </span>

              <span>
                ${item.total_price}
              </span>

            </div>
          ))}

          <div className="text-right mt-6 text-xl font-bold text-[#2D5016]">
            Total: ${order.total}
          </div>

        </div>

      </div>

    </div>
  )
}