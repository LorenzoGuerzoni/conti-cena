/**
 * Calculate total for a participant
 */
export const calculateParticipantTotal = (session, participantId) => {
  if (!session) return null;

  const participant = session.participants?.[participantId];
  if (!participant) return null;

  const items = session.items || {};
  const assignments = session.assignments || {};

  // 1. Calculate assigned items total
  const assignedItemsTotal = Object.values(assignments)
    .filter(a => a.participantId === participantId)
    .reduce((sum, assignment) => {
      const item = items[assignment.itemId];
      if (!item) return sum;
      return sum + (item.unitPrice * assignment.quantity);
    }, 0);

  // 2. Calculate total bill
  const totalBill = Object.values(items).reduce((sum, item) => {
    return sum + (item.unitPrice * item.quantity);
  }, 0);

  // 3. Calculate total assigned
  const totalAssigned = Object.values(assignments).reduce((sum, assignment) => {
    const item = items[assignment.itemId];
    if (!item) return sum;
    return sum + (item.unitPrice * assignment.quantity);
  }, 0);

  // 4. Calculate common fund
  const commonFund = totalBill - totalAssigned;

  // 5. Calculate total paying people
  let totalPayingPeople = 0;

  if (session.host?.role === 'commensale') {
    totalPayingPeople += session.host.peopleCount || 0;
  }

  totalPayingPeople += Object.values(session.participants || {}).reduce((sum, p) => {
    return sum + (p.peopleCount || 0);
  }, 0);

  // 6. Calculate common fund share
  const commonFundShare = totalPayingPeople > 0
    ? (commonFund / totalPayingPeople) * participant.peopleCount
    : 0;

  // 7. Calculate totals
  const exactTotal = assignedItemsTotal + commonFundShare;
  const finalTotal = session.settings?.roundToEuro
    ? Math.round(exactTotal)
    : Math.round(exactTotal * 100) / 100;

  return {
    assignedItemsTotal: Math.round(assignedItemsTotal * 100) / 100,
    commonFundShare: Math.round(commonFundShare * 100) / 100,
    exactTotal: Math.round(exactTotal * 100) / 100,
    finalTotal,
  };
};

/**
 * Calculate breakdown for a participant
 */
export const calculateParticipantBreakdown = (session, participantId) => {
  if (!session) return [];

  const items = session.items || {};
  const assignments = session.assignments || {};

  return Object.values(assignments)
    .filter(a => a.participantId === participantId)
    .map(assignment => {
      const item = items[assignment.itemId];
      if (!item) return null;

      return {
        itemName: item.name,
        quantity: assignment.quantity,
        unitPrice: item.unitPrice,
        cost: Math.round(item.unitPrice * assignment.quantity * 100) / 100,
      };
    })
    .filter(Boolean);
};

/**
 * Calculate available quantity for an item
 */
export const calculateAvailableQuantity = (session, itemId, excludeParticipantId = null) => {
  if (!session) return 0;

  const item = session.items?.[itemId];
  if (!item) return 0;

  const assignments = session.assignments || {};

  const assignedToOthers = Object.values(assignments)
    .filter(a => a.itemId === itemId && a.participantId !== excludeParticipantId)
    .reduce((sum, a) => sum + a.quantity, 0);

  return item.quantity - assignedToOthers;
};

/**
 * Calculate item totals
 */
export const calculateItemTotals = (item, assignments = {}) => {
  const totalPrice = item.unitPrice * item.quantity;
  const assignedQuantity = Object.values(assignments)
    .filter(a => a.itemId === item.id)
    .reduce((sum, a) => sum + a.quantity, 0);
  const availableQuantity = item.quantity - assignedQuantity;

  return {
    totalPrice: Math.round(totalPrice * 100) / 100,
    assignedQuantity,
    availableQuantity,
  };
};

/**
 * Calculate session summary
 */
export const calculateSessionSummary = (session) => {
  if (!session) return null;

  const items = session.items || {};
  const assignments = session.assignments || {};

  const totalBill = Object.values(items).reduce((sum, item) => {
    return sum + (item.unitPrice * item.quantity);
  }, 0);

  const totalAssigned = Object.values(assignments).reduce((sum, assignment) => {
    const item = items[assignment.itemId];
    if (!item) return sum;
    return sum + (item.unitPrice * assignment.quantity);
  }, 0);

  const commonFund = totalBill - totalAssigned;

  let totalPayingPeople = 0;
  if (session.host?.role === 'commensale') {
    totalPayingPeople += session.host.peopleCount || 0;
  }
  totalPayingPeople += Object.values(session.participants || {}).reduce((sum, p) => {
    return sum + (p.peopleCount || 0);
  }, 0);

  return {
    totalBill: Math.round(totalBill * 100) / 100,
    totalAssigned: Math.round(totalAssigned * 100) / 100,
    commonFund: Math.round(commonFund * 100) / 100,
    totalPayingPeople,
  };
};
