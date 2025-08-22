import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";


const data = [
  { name: "Mon", purchases: 20, plans: 10, services: 5 },
  { name: "Tue", purchases: 35, plans: 20, services: 10 },
  { name: "Wed", purchases: 30, plans: 18, services: 12 },
  { name: "Thu", purchases: 50, plans: 25, services: 15 },
  { name: "Fri", purchases: 40, plans: 22, services: 12 },
  { name: "Sat", purchases: 60, plans: 30, services: 18 },
  { name: "Sun", purchases: 45, plans: 28, services: 14 },
];

const RecentMovement = () => {
  return (
    <div className="Recent m-0">
 <div className="recent-movement  shadow-sm p-4 mb-4">
      <div className=" d-flex justify-content-between align-items-start flex-wrap mb-3">
        <div>
          <h5 className="mb-2">Recent Movement</h5>
          <div className="legend mb-2">
            <span className="dot dot-purchases"></span> Purchases
            <span className="dot dot-plans ms-3"></span> Plans
            <span className="dot dot-services ms-3"></span> Services
          </div>
        </div>
        <div className="text-end">
          <div className="btn-group mb-2" role="group">
            <button className="btn btn-outline-secondary btn-sm">Week</button>
            <button className="btn btn-secondary btn-sm">Month</button>
            <button className="btn btn-outline-secondary btn-sm">Year</button>
            <button className="btn btn-outline-secondary btn-sm">Today</button>
          </div>
          <div className="d-flex justify-content-end text-muted mt-2 small">
            <div className="text-center me-3">
              <div className="fw-bold fs-5">25%</div>
              PURCHASE
            </div>
            <div className="text-center me-3">
              <div className="fw-bold fs-5">5%</div>
              PLANS
            </div>
            <div className="text-center">
              <div className="fw-bold fs-5">5%</div>
              SERVICES
            </div>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <XAxis dataKey="name" hide />
          <YAxis hide />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="services"
            stroke="#90caf9"
            fill="#bbdefb"
            stackId="1"
          />
          <Area
            type="monotone"
            dataKey="plans"
            stroke="#64b5f6"
            fill="#64b5f6"
            stackId="1"
          />
          <Area
            type="monotone"
            dataKey="purchases"
            stroke="#4285F4"
            fill="#4285F4"
            stackId="1"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
    </div>
   
  );
};

export default RecentMovement;
