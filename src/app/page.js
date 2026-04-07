"use client";
import AppAreaChart from '@/components/AppAreaChart'
import AppBarChart from '@/components/AppBarChart'
import AppPieChart from '@/components/AppPieChart'
import CardList from '@/components/CardList'
import ToDoList from '@/components/ToDoList';
import { useSidebar } from '@/components/ui/sidebar'
import React from 'react'

const Page = () => {
    const { open } = useSidebar();
  return (
<div className={`grid gap-4 grid-cols-1 sm:grid-cols-2 ${
  open ? "xl:grid-cols-4" : "lg:grid-cols-4"
} items-stretch`}>  

 
  <div className="bg-muted/50 p-4 rounded-xl border col-span-1 sm:col-span-2  h-full">
    <AppBarChart key={open ? "open" : "closed"} />
  </div>
  <div className="bg-muted/50 p-4 rounded-xl border col-span-1 h-full">
    <CardList title="Latest Transactions" />
  </div>
  <div className="bg-muted/50 p-4 rounded-xl border col-span-1 h-full">
    <AppPieChart key={open ? "open" : "closed"} />
  </div>

  <div className="bg-muted/50 p-4 rounded-xl border col-span-1 h-full">
    <ToDoList/> 
  </div>
  <div className="bg-muted/50 p-4 rounded-xl border col-span-1 sm:col-span-2 ... h-full">
    <AppAreaChart key={open ? "open" : "closed"} />
  </div>
  <div className="bg-muted/50 p-4 rounded-xl border col-span-1 h-full">
    <CardList title="Popular Content" />
  </div>

</div>
  )
}

export default Page 
