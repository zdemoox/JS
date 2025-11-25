import React from 'react';
import UserList from '../components/UserList';

const Home: React.FC = () => {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1>Home Page</h1>
      <UserList />
    </div>
  );
};

export default Home;