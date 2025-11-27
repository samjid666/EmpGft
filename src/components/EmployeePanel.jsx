import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchGifts } from '../store/features/gifts/giftsSlice'
import { fetchEmployees, updateEmployeeGifts, setCurrentEmployee } from '../store/features/employees/employeesSlice'
import '../styles/EmployeePanel.css'

function EmployeePanel()
{
  const dispatch = useDispatch()
  // Use Redux `currentEmployee` instead of local selectedEmployee to avoid
  // setting state synchronously inside effects (and keep a single source of truth).
  const [tempSelectedGifts, setTempSelectedGifts] = useState([]) // array of giftIds for UI
  const [showSuccess, setShowSuccess] = useState(false)

  const gifts = useSelector((state) => state.gifts.items)
  const employees = useSelector((state) => state.employees.items)
  const currentEmployee = useSelector((state) => state.employees.currentEmployee)
  const auth = useSelector((state) => state.auth)
  const giftsLoading = useSelector((state) => state.gifts.loading)
  const employeesLoading = useSelector((state) => state.employees.loading)

  useEffect(() =>
  {
    dispatch(fetchGifts())
    dispatch(fetchEmployees())
  }, [dispatch])

  // When auth currentUser or employees list changes, set current employee in Redux
  useEffect(() =>
  {
    if (auth.userRole === 'employee' && auth.currentUser)
    {
      const emp = employees.find(e => e.id === auth.currentUser.id || e.email === auth.currentUser.email)
      if (emp)
      {
        // Only update Redux currentEmployee (avoid local setState inside effect)
        dispatch(setCurrentEmployee(emp))
        // Do not set local temp state here to avoid synchronous setState inside effect.
      }
    }
  }, [auth.userRole, auth.currentUser, employees, dispatch])

  const handleSelectEmployee = (employee) =>
  {
    // Set selected employee in Redux; update local tempSelectedGifts for UI
    const ids = (employee.selectedGifts || []).map(item => (typeof item === 'number' ? item : item.giftId))
    setTempSelectedGifts(ids)
    dispatch(setCurrentEmployee(employee))
  }

  const handleGiftToggle = (giftId) =>
  {
    const current = tempSelectedGifts.length ? tempSelectedGifts : (currentEmployee?.selectedGifts || []).map(item => (typeof item === 'number' ? item : item.giftId))

    if (current.includes(giftId))
    {
      setTempSelectedGifts(current.filter(id => id !== giftId))
    } else
    {
      if (current.length < 4)
      {
        setTempSelectedGifts([...current, giftId])
      } else
      {
        alert('You can select maximum 4 gifts!')
      }
    }
  }

  // Derive displayed selections from temp state or from employee record
  const displayedSelected = tempSelectedGifts.length ? tempSelectedGifts : (currentEmployee?.selectedGifts || []).map(item => (typeof item === 'number' ? item : item.giftId))

  const handleSaveGifts = async () =>
  {
    // Use Redux currentEmployee as source of truth
    if (!currentEmployee) return

    // Map selected ids to objects with metadata
    const payload = tempSelectedGifts.map((id) => ({
      giftId: id,
      selectedAt: new Date().toISOString(),
      department: currentEmployee.department || 'Unknown'
    }))

    await dispatch(updateEmployeeGifts({
      employeeId: currentEmployee.id,
      selectedGifts: payload
    }))
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  if (giftsLoading || employeesLoading)
  {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="employee-panel">
      <h1>🎁 Employee Gift Selection Portal</h1>

      <div className="employee-panel-content">
        {/* Employee Selection - Only visible to Admin */}
        {auth.userRole !== 'employee' && (
          <div className="employee-selection">
            <h2>Select Your Profile</h2>
            <div className="employee-list">
              {employees.map((emp) => (
                <button
                  key={emp.id}
                  className={`employee-btn ${currentEmployee?.id === emp.id ? 'active' : ''}`}
                  onClick={() => handleSelectEmployee(emp)}
                >
                  <div className="emp-info">
                    <div className="emp-name">{emp.name}</div>
                    <div className="emp-dept">{emp.department}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Gift Selection */}
        {currentEmployee && (
          <div className={`gift-selection ${auth.userRole === 'employee' ? 'full-width' : ''}`}>
            <h2>Select Your Gifts (Max 4)</h2>
            <div className="gift-counter">
              Selected: <span className={displayedSelected.length >= 4 ? 'full' : ''}>{displayedSelected.length}</span>/4
            </div>

            <div className="gifts-grid">
              {gifts.map((gift) => (
                <div
                  key={gift.id}
                  className={`gift-card ${displayedSelected.some(id => String(id) === String(gift.id)) ? 'selected' : ''}`}
                  onClick={() => handleGiftToggle(gift.id)}
                >
                  <img src={gift.image} alt={gift.name} />
                  <div className="gift-info">
                    <h3>{gift.name}</h3>
                    <p>{gift.description}</p>
                    <span className="category">{gift.category}</span>
                  </div>
                  {displayedSelected.some(id => String(id) === String(gift.id)) && (
                    <div className="checkmark">✓</div>
                  )}
                </div>
              ))}
            </div>

            <div className="action-buttons">
              <button className="save-btn" onClick={handleSaveGifts}>
                Save My Selections
              </button>
            </div>

            {showSuccess && (
              <div className="success-message">✓ Your gift selections have been saved!</div>
            )}

            {/* Current Selections */}
            <div className="current-selections">
              <h3>Your Current Selections:</h3>
              <div className="selected-gifts-list">
                {displayedSelected.length === 0 ? (
                  <p className="no-selection">No gifts selected yet</p>
                ) : (
                  <ul>
                    {displayedSelected.map((giftId) =>
                    {
                      const gift = gifts.find(g => String(g.id) === String(giftId))
                      return (
                        <li key={giftId}>
                          <span>{gift?.name || 'Unknown Gift'}</span>
                          <button
                            className="remove-btn"
                            onClick={() => handleGiftToggle(giftId)}
                            title="Remove gift"
                          >
                            ✕
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default EmployeePanel
