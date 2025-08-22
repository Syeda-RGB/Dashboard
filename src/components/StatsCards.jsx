// Card.js
import React from 'react';

import { AreaChart, Area, ResponsiveContainer } from 'recharts';

// Sample data for the charts
const chartData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
];

// Arrow SVG component
const ArrowUp = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 19V5M5 12l7-7 7 7" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ArrowDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 5v14M19 12l-7 7-7-7" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Card = () => {
  // Array of objects defined inside the component
  const cardData = [
    {
      id: 1,
      title: "New Users",
      number: "3,024",
      trend: "up",
      change: "12%",
      chartColor: "#3B82F6",
      chartData: chartData
    },
    {
      id: 2,
      title: "Monthly Sales",
      number: "$5,234",
      trend: "up",
      change: "8%",
      chartColor: "#10B981",
      chartData: chartData
    },
    {
      id: 3,
      title: "Impressions",
      number: "12,987",
      trend: "down",
      change: "3%",
      chartColor: "#F59E0B",
      chartData: chartData
    },
    {
      id: 4,
      title: "Downloads",
      number: "1,234",
      trend: "up",
      change: "15%",
      chartColor: "#8B5CF6",
      chartData: chartData
    }
  ];

  return (
   <div className=''>
 <div className="container Stats_main mt-1">
    <div className="row g-5">
      {cardData.map((cards) => (
        <div key={cards.id} className="col-12 col-sm-6 col-md-6 col-lg-3 mb-3 ">
          <div className="border rounded shadow-sm p-3 bg-white h-100">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h5 className="mb-0 StatsTitle">{cards.title}</h5>
              <div className={`d-flex align-items-center ${cards.trend === "up" ? "text-success" : "text-danger"}`}>
                {cards.trend === "up" ? <ArrowUp /> : <ArrowDown />}
                <span className="ms-1 fw-bold">{cards.change}</span>
              </div>
            </div>
            <div className="fs-4 fw-semibold mb-2 StatsNum">{cards.number}</div>
            <div style={{ height: '50px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cards.chartData}>
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke={cards.chartColor}
                    fill={cards.chartColor}
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
   </div>

 
);

};

export default Card;