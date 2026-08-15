import type { UUID } from "node:crypto";
import { API_URL } from "../../lib/constants";
import type { Tracker } from "./type";

export const fetchTrackers = async (): Promise<Tracker[]> => {
  const response = await fetch(`${API_URL}/trackers`, {
    method: 'GET',
    credentials: 'include'
  });

  if (!response.ok) {
    throw new Error('ggs');
  }

  return response.json();
};

export const newTracker = async (body: any): Promise<Tracker> => {
  const response = await fetch(`${API_URL}/trackers/new`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    credentials: 'include'
  });

  if (!response.ok) {
    throw new Error('ggs');
  }

  return response.json();
};

export const deleteTracker = async (id: UUID) => {
  const response = await fetch(`${API_URL}/trackers/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include'
  });

  if (!response.ok) {
    throw new Error('ggs');
  }
};

export const completeTracker = async (id: UUID) => {
  const response = await fetch(`${API_URL}/trackers/${id}/complete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include'
  });

  if (!response.ok) {
    throw new Error('ggs');
  }
}

export const deleteTrackerCompletion = async (id: UUID) => {
  const response = await fetch(`${API_URL}/trackers/${id}/completion`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include'
  });

  if (!response.ok) {
    throw new Error('ggs');
  }
}
