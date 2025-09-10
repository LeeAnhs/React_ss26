import React from 'react';


const teams = [
  { id: '1', name: 'A' },
  { id: '2', name: 'B' },
  { id: '3', name: 'C' },
];

import { Link, Outlet } from 'react-router-dom';

const Teams: React.FC = () => {
  return (
    <div>
      <h2>Teams</h2>
      <ul>
        {teams.map(team => (
          <li key={team.id}>
            <Link to={team.id}>{team.name}</Link>
          </li>
        ))}
      </ul>
      <Outlet />
    </div>
  );
};

export default Teams;
