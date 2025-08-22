import React from "react";
import { PieChart, Pie, Cell } from "recharts";


const pieData = [
  { name: "Premium Purchases", value: 125, color: "#4CAF50" },
  { name: "Standard Plans", value: 1569, color: "#FFC107" },
  { name: "Services", value: 824, color: "#2196F3" },
];

const Dashboard = () => {
  return (
    <div className="dashboard_main">
         <div className="dashboard-container">
      {/* Progress Card */}
      <div className="card ">
        <h3>Current Progress</h3>
        <hr />
        <div className="progress-group">
          <label>Bootstrap Admin</label>
          <div className="progress-bar"><div style={{ width: "30%" }} /></div>

          <label>Custom Work</label>
          <div className="progress-bar"><div style={{ width: "70%" }} /></div>

          <label>Clients Module</label>
          <div className="progress-bar"><div style={{ width: "20%" }} /></div>

          <label>Email Templates</label>
          <div className="progress-bar"><div style={{ width: "90%" }} /></div>

          <label>Plans Module</label>
          <div className="progress-bar"><div style={{ width: "40%" }} /></div>
        </div>
      </div>

      {/* Sales Chart */}
     <div className="card center">
  <h3>Top Sales</h3>

  <div className="chart-wrapper">
    <PieChart width={200} height={200}>
      <Pie
        data={pieData}
        dataKey="value"
        innerRadius={60}
        outerRadius={80}
        paddingAngle={5}
      >
        {pieData.map((entry, index) => (
          <Cell key={index} fill={entry.color} />
        ))}
      </Pie>
    </PieChart>
    <h1 className="chart-total">36</h1>
  </div>

  <div className="sales-legend">
    {pieData.map((entry, i) => (
      <div key={i} className="legend-item">
        <span style={{ color: entry.color }}>■</span> {entry.name}
        <span>{entry.value}</span>
      </div>
    ))}
  </div>
</div>


      {/* Calendar */}
      <div className="card ">
        <h3>July 2025</h3>
        <table className="calendar">
          <thead>
            <tr>
              <th>Su</th><th>Mo</th><th>Tu</th><th>We</th>
              <th>Th</th><th>Fr</th><th>Sa</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="muted">29</td><td className="muted">30</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
            <tr><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td></tr>
            <tr><td>13</td><td>14</td><td>15</td><td className="highlight">16</td><td>17</td><td>18</td><td>19</td></tr>
            <tr><td className="highlight">20</td><td>21</td><td>22</td><td>23</td><td>24</td><td className="today">25</td><td>26</td></tr>
            <tr><td>27</td><td>28</td><td>29</td><td>30</td><td>31</td><td>1</td><td>2</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    </div>
   
  );
};

export default Dashboard;
