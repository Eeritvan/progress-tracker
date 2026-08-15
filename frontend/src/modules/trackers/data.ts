import { createAsync, query } from '@solidjs/router';
import { fetchTrackers } from './api';

const getTrackers = query(fetchTrackers, 'trackers');

const TrackerData = () => {
  return createAsync(() => getTrackers());
};

export default TrackerData;
