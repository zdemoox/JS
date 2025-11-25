import React from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector} from '../store/hooks';
import { RootState } from '../store';

const UserList: React.FC = () => {
  const users = useAppSelector((state) => state.users);

  return (
    <div>
      <h2>User List</h2>
      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {users.map(user => (
            <div
              key={user.id}
              style={{
                border: '1px solid #ddd',
                padding: '15px',
                borderRadius: '8px',
                backgroundColor: 'white'
              }}
            >
              <Link 
                to={`/user/${user.id}`}
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'block'
                }}
              >
                <div style={{ fontWeight: 'bold', fontSize: '18px' }}>
                  {user.name}
                </div>
                <div style={{ color: '#666', marginTop: '5px' }}>
                  {user.email}
                </div>
                <div style={{ 
                  marginTop: '10px', 
                  color: '#007bff',
                  fontSize: '14px'
                }}>
                  Click to view details →
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserList;