import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../store'
import { updateUserName } from '../store/slices/usersSlice'

const UserDetail: React.FC = () => {
  const { userId } = useParams<{ userId: string }>()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  
  const user = useSelector((state: RootState) =>
    state.users.find(user => user.id === parseInt(userId || '0'))
  )

  const [newName, setNewName] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (user) {
      setNewName(user.name)
    }
  }, [user])

  if (!user) {
    return (
      <div>
        <h2>User not found</h2>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </div>
    )
  }

  const handleSave = () => {
    if (newName.trim() && newName !== user.name) {
      dispatch(updateUserName({
        id: user.id,
        newName: newName.trim()
      }))
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setNewName(user.name)
    setIsEditing(false)
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <button 
        onClick={() => navigate('/')}
        style={{ marginBottom: '20px', padding: '8px 16px' }}
      >
        ← Back to Users
      </button>
      
      <h1>User Details</h1>
      
      <div style={{ 
        border: '1px solid #ddd', 
        padding: '20px', 
        borderRadius: '8px',
        backgroundColor: '#f9f9f9'
      }}>
        <div style={{ marginBottom: '15px' }}>
          <strong>ID:</strong> {user.id}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Email:</strong> {user.email}
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            <strong>Name:</strong>
          </label>
          {isEditing ? (
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{
                padding: '8px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                width: '100%',
                fontSize: '16px'
              }}
              autoFocus
            />
          ) : (
            <div style={{ 
              padding: '8px', 
              border: '1px solid transparent',
              fontSize: '16px'
            }}>
              {user.name}
            </div>
          )}
        </div>

        {isEditing ? (
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={handleSave}
              style={{
                padding: '10px 20px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Save
            </button>
            <button 
              onClick={handleCancel}
              style={{
                padding: '10px 20px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button 
            onClick={() => setIsEditing(true)}
            style={{
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Edit Name
          </button>
        )}
      </div>
    </div>
  )
}

export default UserDetail