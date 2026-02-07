import React from 'react';
import Counter from './features/counter/Counter';
import Todo from './features/todo/Todo';

const App = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Redux Practice App</h1>

      <hr />

      <Counter />

      <hr />

      <Todo />
    </div>
  );
};

export default App;
