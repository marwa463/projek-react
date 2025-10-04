// src/actions/analytics.js
import axios from 'axios';
import config from '../config';
import mock from '../mock'; // default export yang kita tambahkan

export const RECEIVED_DATA_SUCCESS = 'RECEIVED_DATA_SUCCESS';
export const RECEIVING_DATA = 'RECEIVING_DATA';

export function receiveDataRequest() {
  return (dispatch) => {
    dispatch(receivingData());

    if (!config.isBackend) {
      // gunakan mock.backendData (sesuaikan struktur)
      const data = mock.backendData || [];
      dispatch(receiveDataSuccess(data));
      return;
    }

    axios.get('/analytics')
      .then(res => dispatch(receiveDataSuccess(res.data)))
      .catch(err => {
        console.error('analytics fetch error', err);
        dispatch(receiveDataSuccess([])); // fallback
      });
  };
}

export function receiveDataSuccess(payload) {
  return {
    type: RECEIVED_DATA_SUCCESS,
    payload
  };
}

export function receivingData() {
  return {
    type: RECEIVING_DATA
  };
}
