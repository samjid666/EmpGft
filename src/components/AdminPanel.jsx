import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchGifts } from '../store/features/gifts/giftsSlice'
import { fetchEmployees } from '../store/features/employees/employeesSlice'
import '../styles/AdminPanel.css'

function AdminPanel()
{
  const dispatch = useDispatch()

  const gifts = useSelector((state) => state.gifts.items)
  const employees = useSelector((state) => state.employees.items)
  const giftsLoading = useSelector((state) => state.gifts.loading)
  const employeesLoading = useSelector((state) => state.employees.loading)

  useEffect(() =>
  {
    dispatch(fetchGifts())
    dispatch(fetchEmployees())
  }, [dispatch])

  const [page, setPage] = useState(1)
  const pageSize = 6

  const getGiftById = (giftId) =>
  {
    return gifts.find(g => String(g.id) === String(giftId))
  }

  const getGiftStats = () =>
  {
    const stats = {}
    gifts.forEach((gift) =>
    {
      stats[gift.id] = {
        name: gift.name,
        count: 0
      }
    })

    employees.forEach((emp) =>
    {
      (emp.selectedGifts || []).forEach((item) =>
      {
        const giftId = typeof item === 'number' ? item : item.giftId
        // Find the key that matches string comparison
        const key = Object.keys(stats).find(k => String(k) === String(giftId))
        if (key && stats[key])
        {
          stats[key].count++
        }
      })
    })

    return stats
  }

  if (giftsLoading || employeesLoading)
  {
    return <div className="loading">Loading...</div>
  }

  const giftStats = getGiftStats()
  const employeesWithGifts = employees.filter(emp => (emp.selectedGifts || []).length > 0)
  const employeesWithoutGifts = employees.filter(emp => (emp.selectedGifts || []).length === 0)

  const totalPages = Math.max(1, Math.ceil(employeesWithGifts.length / pageSize))
  const paginatedEmployees = employeesWithGifts.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="admin-panel">
      <h1>👨‍💼 Admin Dashboard - Gift Management</h1>

      {/* Statistics Section */}
      <div className="stats-section">
        <h2>📊 Statistics</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{employees.length}</div>
            <div className="stat-label">Total Employees</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{employeesWithGifts.length}</div>
            <div className="stat-label">Employees with Gifts</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{employeesWithoutGifts.length}</div>
            <div className="stat-label">Pending Selection</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{gifts.length}</div>
            <div className="stat-label">Available Gifts</div>
          </div>
        </div>
      </div>

      {/* Gift Popularity Section */}
      <div className="gift-popularity-section">
        <h2>🎁 Gift Popularity</h2>
        <div className="popularity-list">
          {gifts.map((gift) => (
            <div key={gift.id} className="popularity-item">
              <div className="gift-name">{gift.name}</div>
              <div className="popularity-bar">
                <div
                  className="bar-fill"
                  style={{ width: `${(giftStats[gift.id]?.count || 0) / employees.length * 100}%` }}
                >
                </div>
              </div>
              <div className="popularity-count">
                {giftStats[gift.id]?.count || 0} selected
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Employees with Gifts (card view + pagination) */}
      <div className="employees-section">
        <h2>✅ Employees with Selected Gifts ({employeesWithGifts.length})</h2>
        <div className="employees-cards">
          {paginatedEmployees.map((emp) => (
            <div className="emp-card" key={emp.id}>
              <div className="emp-card-header">
                <div className="emp-name">{emp.name}</div>
                <div className="emp-dept">{emp.department}</div>
              </div>
              <div className="emp-card-body">
                <div className="emp-email">{emp.email}</div>
                <div className="emp-gifts">
                  {(emp.selectedGifts || []).map((item, idx) =>
                  {
                    const giftId = typeof item === 'number' ? item : item.giftId
                    const meta = typeof item === 'number' ? null : item
                    const gift = gifts.find(g => String(g.id) === String(giftId))
                    return (
                      <div className="emp-gift" key={idx}>
                        <img src={gift?.image} alt={gift?.name} />
                        <div className="gift-details">
                          <div className="gift-name">{gift?.name || 'Unknown Gift'}</div>
                          {meta && <div className="gift-meta">{new Date(meta.selectedAt).toLocaleString()}</div>}
                          <div className="gift-meta">Dept: {meta?.department || emp.department}</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="pagination">
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
          <span>Page {page} / {totalPages}</span>
          <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
        </div>
      </div>

      {/* Employees Pending Selection */}
      {employeesWithoutGifts.length > 0 && (
        <div className="pending-section">
          <h2>⏳ Employees Pending Selection ({employeesWithoutGifts.length})</h2>
          <div className="pending-list">
            {employeesWithoutGifts.map((emp) => (
              <div key={emp.id} className="pending-item">
                <div className="pending-info">
                  <div className="pending-name">{emp.name}</div>
                  <div className="pending-details">
                    <span className="dept">{emp.department}</span>
                    <span className="email">{emp.email}</span>
                  </div>
                </div>
                <div className="pending-status">Awaiting Selection</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPanel
