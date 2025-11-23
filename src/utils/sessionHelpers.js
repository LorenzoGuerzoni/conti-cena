import { v4 as uuidv4 } from 'uuid';

/**
 * Generate unique session ID
 */
export const generateSessionId = () => {
  return uuidv4().split('-')[0]; // Short ID (8 chars)
};

/**
 * Generate unique ID for items, participants, assignments
 */
export const generateId = () => {
  return uuidv4();
};

/**
 * Check if session is expired
 */
export const isSessionExpired = (session) => {
  if (!session) return true;
  return Date.now() > session.expiresAt;
};

/**
 * Get time remaining in milliseconds
 */
export const getTimeRemaining = (expiresAt) => {
  return Math.max(0, expiresAt - Date.now());
};

/**
 * Format time remaining as string
 */
export const formatTimeRemaining = (expiresAt) => {
  const remaining = getTimeRemaining(expiresAt);
  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};

/**
 * Create session object
 */
export const createSessionObject = (hostName, hostRole, hostPeopleCount, roundToEuro) => {
  const id = generateSessionId();
  const now = Date.now();
  const expiresAt = now + (24 * 60 * 60 * 1000); // 24 hours

  return {
    id,
    createdAt: now,
    expiresAt,
    status: 'active',
    host: {
      name: hostName,
      role: hostRole,
      peopleCount: hostRole === 'commensale' ? hostPeopleCount : 0,
    },
    settings: {
      roundToEuro,
    },
    items: {},
    participants: {},
    assignments: {},
  };
};

/**
 * Create item object
 */
export const createItemObject = (name, unitPrice, quantity) => {
  return {
    id: generateId(),
    name: name.trim(),
    unitPrice: Math.round(unitPrice * 100) / 100,
    quantity: parseInt(quantity, 10),
  };
};

/**
 * Create participant object
 */
export const createParticipantObject = (nickname, peopleCount) => {
  return {
    id: generateId(),
    nickname: nickname.trim(),
    peopleCount: parseInt(peopleCount, 10),
    joinedAt: Date.now(),
    isPaid: false,
  };
};

/**
 * Create assignment object
 */
export const createAssignmentObject = (participantId, itemId, quantity) => {
  return {
    id: generateId(),
    participantId,
    itemId,
    quantity: parseInt(quantity, 10),
    assignedAt: Date.now(),
  };
};

/**
 * Get session join URL
 */
export const getJoinUrl = (sessionId) => {
  const baseUrl = window.location.origin;
  return `${baseUrl}/join/${sessionId}`;
};

/**
 * Copy to clipboard
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const success = document.execCommand('copy');
    document.body.removeChild(textarea);
    return success;
  }
};

/**
 * Share using Web Share API
 */
export const shareSession = async (sessionId) => {
  const url = getJoinUrl(sessionId);
  const text = 'Unisciti alla divisione del conto su DividiLaCena!';

  if (navigator.share) {
    try {
      await navigator.share({
        title: 'DividiLaCena',
        text,
        url,
      });
      return true;
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Share failed:', err);
      }
      return false;
    }
  }

  // Fallback to copy
  return copyToClipboard(url);
};
