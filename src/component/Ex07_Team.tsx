import React from 'react';
import { useParams } from 'react-router-dom';

const Team: React.FC = () => {
  const { teamId } = useParams<{ teamId: string }>();
  return (
    <div>
      <h3>Chi tiết Team</h3>
      <p>Team ID: <b>{teamId}</b></p>
    </div>
  );
};

export default Team;
