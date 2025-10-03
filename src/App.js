import React from 'react';
import Rout from './rout/rout';
import { Provider } from 'react-redux';
import store  from "./store";

function App() {
  return (
    <div>
      <Provider store={store}>
        <Rout />
      </Provider>
    </div>
  );
}

export default App;
