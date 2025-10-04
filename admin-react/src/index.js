// harus paling atas buat fix axios "process/browser"
import process from "process";
window.process = process;

// library React
import React from "react";
import ReactDOM from "react-dom/client";

// redux & middleware
import { createStore, applyMiddleware, compose } from "redux";
import { Provider } from "react-redux";
import { routerMiddleware } from "connected-react-router";
import { thunk as ReduxThunk } from "redux-thunk";

// router & history
import { createHashHistory } from "history";

// axios config
import axios from "axios";

// service worker
import * as serviceWorker from "./serviceWorker";

// app config & reducer
import App from "./components/App";
import config from "./config";
import createRootReducer from "./reducers";

// actions
import { doInit } from "./actions/auth";

// ========== HISTORY ==========
const history = createHashHistory();

export function getHistory() {
  return history;
}

// ========== AXIOS CONFIG ==========
axios.defaults.baseURL = config.baseURLApi;
axios.defaults.headers.common["Content-Type"] = "application/json";
const token = localStorage.getItem("token");
if (token) {
  axios.defaults.headers.common["Authorization"] = "Bearer " + token;
}

// ========== STORE ==========
export const store = createStore(
  createRootReducer(history),
  compose(applyMiddleware(routerMiddleware(history), ReduxThunk))
);

// init auth
store.dispatch(doInit());

// ========== RENDER APP ==========
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);

// service worker
serviceWorker.unregister();
