
import React from 'react'
import StatsCards from './StatsCards'
import RecentMovement from './RecentMovement'
import Tables from './Tables';
import Details from './Details'
export default function Main() {
  return (
    <div>
      <StatsCards/>
       <RecentMovement/>
        <Tables/>
             <Details/>
    </div>
  )
}
