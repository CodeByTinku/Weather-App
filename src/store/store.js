import { applyMiddleware, compose, createStore } from 'redux';
// If you use redux-thunk v3+
import { thunk } from 'redux-thunk'; // ✅ named export for v3[web:12]
import rootReducer from './reducers/index';
// Prefer this compose helper for DevTools
const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  rootReducer,
  composeEnhancers(
    applyMiddleware(thunk)
  )
);

export default store;
