import React from 'react';

function generateLorem(words: number) {
  const lorem = `Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`.split(' ');
  let result = [];
  for (let i = 0; i < words; i++) {
    result.push(lorem[i % lorem.length]);
  }
  return result.join(' ');
}

const LazyComponent: React.FC = () => {
  return (
    <div style={{ padding: 24 }}>
        <h3>LazyCompo</h3>
    </div>
  );
};

export default LazyComponent;
