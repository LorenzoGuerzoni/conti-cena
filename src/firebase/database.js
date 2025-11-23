import { ref, set, get, update, remove, onValue, off } from 'firebase/database';
import { database } from './config';

/**
 * Create a new session
 */
export const createSession = async (sessionData) => {
  const sessionRef = ref(database, `sessions/${sessionData.id}`);
  await set(sessionRef, sessionData);
  return sessionData.id;
};

/**
 * Get session by ID
 */
export const getSession = async (sessionId) => {
  const sessionRef = ref(database, `sessions/${sessionId}`);
  const snapshot = await get(sessionRef);
  return snapshot.exists() ? snapshot.val() : null;
};

/**
 * Update session
 */
export const updateSession = async (sessionId, updates) => {
  const sessionRef = ref(database, `sessions/${sessionId}`);
  await update(sessionRef, updates);
};

/**
 * Delete session
 */
export const deleteSession = async (sessionId) => {
  const sessionRef = ref(database, `sessions/${sessionId}`);
  await remove(sessionRef);
};

/**
 * Subscribe to session changes (real-time)
 */
export const subscribeToSession = (sessionId, callback) => {
  const sessionRef = ref(database, `sessions/${sessionId}`);
  onValue(sessionRef, (snapshot) => {
    callback(snapshot.exists() ? snapshot.val() : null);
  });
  return () => off(sessionRef);
};

/**
 * Add item to session
 */
export const addItem = async (sessionId, item) => {
  const itemRef = ref(database, `sessions/${sessionId}/items/${item.id}`);
  await set(itemRef, item);
};

/**
 * Update item
 */
export const updateItem = async (sessionId, itemId, updates) => {
  const itemRef = ref(database, `sessions/${sessionId}/items/${itemId}`);
  await update(itemRef, updates);
};

/**
 * Delete item
 */
export const deleteItem = async (sessionId, itemId) => {
  const itemRef = ref(database, `sessions/${sessionId}/items/${itemId}`);
  await remove(itemRef);

  // Also delete all assignments for this item
  const assignmentsRef = ref(database, `sessions/${sessionId}/assignments`);
  const snapshot = await get(assignmentsRef);
  if (snapshot.exists()) {
    const assignments = snapshot.val();
    const updates = {};
    Object.entries(assignments).forEach(([id, assignment]) => {
      if (assignment.itemId === itemId) {
        updates[id] = null;
      }
    });
    if (Object.keys(updates).length > 0) {
      await update(assignmentsRef, updates);
    }
  }
};

/**
 * Add participant
 */
export const addParticipant = async (sessionId, participant) => {
  const participantRef = ref(database, `sessions/${sessionId}/participants/${participant.id}`);
  await set(participantRef, participant);
};

/**
 * Update participant
 */
export const updateParticipant = async (sessionId, participantId, updates) => {
  const participantRef = ref(database, `sessions/${sessionId}/participants/${participantId}`);
  await update(participantRef, updates);
};

/**
 * Add/Update assignment
 */
export const setAssignment = async (sessionId, assignment) => {
  const assignmentRef = ref(database, `sessions/${sessionId}/assignments/${assignment.id}`);
  await set(assignmentRef, assignment);
};

/**
 * Delete assignment
 */
export const deleteAssignment = async (sessionId, assignmentId) => {
  const assignmentRef = ref(database, `sessions/${sessionId}/assignments/${assignmentId}`);
  await remove(assignmentRef);
};
