import React from 'react';


const TablesComponent = () => {
  // Sample data
  const purchasesData = [
    { product: 'Sony Xperia M4', price: '$149', date: 'Aug 23, 2018', state: 'Completed' },
    { product: 'Apple iPhone 6', price: '$535', date: 'Aug 20, 2018', state: 'Completed' },
    { product: 'Samsung Galaxy S7', price: '$583', date: 'Aug 18, 2018', state: 'Pending' },
    { product: 'HTC One M9', price: '$350', date: 'Aug 15, 2018', state: 'Pending' },
    { product: 'Sony Xperia Z5', price: '$495', date: 'Aug 13, 2018', state: 'Cancelled' }
  ];

  const commitsData = [
    { user: '🟩 Penelope Thornton', commit: 'Topbar dropdown style', date: 'Aug 16, 2018' },
    { user: '🟪 Benji Harper', commit: 'Left sidebar adjustments', date: 'Jul 15, 2018' },
    { user: '🟫 Justine Myranda', commit: 'Main structure markup', date: 'Jul 28, 2018' },
    { user: '🟬 Sherwood Clifford', commit: 'Initial commit', date: 'Jun 30, 2018' }
  ];

  return (
    <div className="tables-container">
  <div className="tables-wrapper grid-container">
    {/* Purchases Table */}
    <div className="table-section span-2-rows span-1-cols">
      <h2>Purchases</h2>
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Date</th>
              <th>State</th>
            </tr>
          </thead>
          <tbody>
            {purchasesData.map((item, index) => (
              <tr key={index}>
                <td>{item.product}</td>
                <td>{item.price}</td>
                <td>{item.date}</td>
                <td>
                  <span className={`state-badge ${item.state.toLowerCase()}`}>
                    {item.state}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    {/* Commits Table */}
    <div className="table-section span-1-cols">
      <h2>Latest Commits</h2>
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>User</th>
              <th>Commit</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {commitsData.map((item, index) => (
              <tr key={index}>
                <td>{item.user}</td>
                <td>{item.commit}</td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>

  );
};

export default TablesComponent;