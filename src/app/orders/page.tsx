'use client'

import { useEffect, useState } from 'react'
import FoodioTopbar from '@/components/FoodioTopbar'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/contexts/AuthContext'

const STATUS_FLOW = ['Pending','Preparing','Ready','Completed']

export default function OrdersPage(){

  const { user } = useAuth()
  const supabase = createClient()

  const [orders,setOrders] = useState<any[]>([])
  const [loading,setLoading] = useState(true)

  useEffect(()=>{

    if(user){
      fetchOrders()
    }

  },[user])

  async function fetchOrders(){

    const { data } = await supabase
      .from('orders')
      .select(`
        *,
        order_items(*)
      `)
      .eq('user_id',user?.id)
      .order('placed_at',{ascending:false})

    setOrders(data || [])
    setLoading(false)
  }

  function getStepIndex(status:string){
    return STATUS_FLOW.indexOf(status)
  }

  if(loading){
    return <div className="p-20">Loading...</div>
  }

  return(
    <div className="min-h-screen bg-cream">

      <FoodioTopbar />

      <div className="max-w-4xl mx-auto py-10">

        <h1 className="text-3xl font-800 text-[#1C1C1C] mb-8">
          My Orders
        </h1>

        <div className="space-y-6">

          {orders.map(order=>{

            const step = getStepIndex(order.status)

            return(
              <div
                key={order.id}
                className="bg-white border border-[#E8DDD0] rounded-2xl p-6"
              >

                {/* HEADER */}
                <div className="flex justify-between mb-4">

                  <div>
                    <p className="font-700 text-[#1C1C1C]">
                      Order #{order.order_number}
                    </p>

                    <p className="text-sm text-[#9B9B9B]">
                      Placed on {new Date(order.placed_at).toLocaleString()}
                    </p>

                  </div>

                  <div className="text-right">

                    <p className="text-lg font-800">
                      ${order.total}
                    </p>

                    <span className={`
                      text-xs px-3 py-1 rounded-full
                      ${order.status==='Completed'
                        ? 'bg-green-100 text-green-700'
                        : order.status==='Pending'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-blue-100 text-blue-700'
                      }
                    `}>
                      {order.status}
                    </span>

                  </div>

                </div>

                {/* ITEMS */}
                <div className="border-t border-b py-4 space-y-2">

                  {order.order_items.map((item:any)=>(
                    <div key={item.id} className="flex justify-between text-sm">

                      <span>
                        {item.quantity}x {item.menu_item_name}
                      </span>

                      <span>
                        ${item.total_price}
                      </span>

                    </div>
                  ))}

                </div>

                {/* TOTAL */}
                <div className="text-right mt-3 font-700">
                  Total Amount : ${order.total}
                </div>

                {/* ADDRESS */}
                <p className="text-sm text-[#6B6B6B] mt-4">
                  Delivering to : {order.delivery_address}
                </p>

                {/* STATUS TRACKER */}
                <div className="mt-6">

                  <div className="flex items-center justify-between">

                    {STATUS_FLOW.map((s,i)=>{

                      const active = i <= step

                      return(
                        <div key={s} className="flex-1 text-center">

                          <div className={`
                            w-4 h-4 mx-auto rounded-full
                            ${active
                              ? 'bg-[#2D5016]'
                              : 'bg-gray-300'
                            }
                          `} />

                          <p className="text-xs mt-2 text-[#6B6B6B]">
                            {s.toUpperCase()}
                          </p>

                        </div>
                      )
                    })}

                  </div>

                  {/* LINE */}
                  <div className="relative top-[-20px] z-[-1] h-[2px] bg-gray-300 mx-3">
                    <div
                      className="h-[2px] bg-[#2D5016]"
                      style={{
                        width: `${(step/(STATUS_FLOW.length-1))*100}%`
                      }}
                    />
                  </div>

                </div>

              </div>
            )
          })}

        </div>

      </div>

    </div>
  )
}