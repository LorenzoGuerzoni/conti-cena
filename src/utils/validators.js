/**
 * Validate item name
 */
export const validateItemName = (name) => {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'Il nome è obbligatorio' };
  }
  if (name.length > 50) {
    return { valid: false, error: 'Il nome deve essere massimo 50 caratteri' };
  }
  return { valid: true };
};

/**
 * Validate unit price
 */
export const validateUnitPrice = (price) => {
  const numPrice = parseFloat(price);
  if (isNaN(numPrice)) {
    return { valid: false, error: 'Prezzo non valido' };
  }
  if (numPrice <= 0) {
    return { valid: false, error: 'Il prezzo deve essere maggiore di 0' };
  }
  if (numPrice > 10000) {
    return { valid: false, error: 'Il prezzo massimo è €10,000' };
  }
  // Check max 2 decimals
  if (!(/^\d+(\.\d{1,2})?$/.test(price.toString()))) {
    return { valid: false, error: 'Massimo 2 decimali' };
  }
  return { valid: true, value: Math.round(numPrice * 100) / 100 };
};

/**
 * Validate quantity
 */
export const validateQuantity = (quantity) => {
  const numQuantity = parseInt(quantity, 10);
  if (isNaN(numQuantity)) {
    return { valid: false, error: 'Quantità non valida' };
  }
  if (numQuantity <= 0) {
    return { valid: false, error: 'La quantità deve essere maggiore di 0' };
  }
  if (numQuantity > 100) {
    return { valid: false, error: 'La quantità massima è 100' };
  }
  if (!Number.isInteger(numQuantity)) {
    return { valid: false, error: 'La quantità deve essere un numero intero' };
  }
  return { valid: true, value: numQuantity };
};

/**
 * Validate nickname
 */
export const validateNickname = (nickname) => {
  if (!nickname || nickname.trim().length === 0) {
    return { valid: false, error: 'Il nomignolo è obbligatorio' };
  }
  if (nickname.length > 30) {
    return { valid: false, error: 'Il nomignolo deve essere massimo 30 caratteri' };
  }
  // Check no special chars except spaces, apostrophes, hyphens
  if (!/^[a-zA-ZÀ-ÿ0-9\s'-]+$/.test(nickname)) {
    return { valid: false, error: 'Solo lettere, numeri e spazi' };
  }
  return { valid: true, value: nickname.trim() };
};

/**
 * Validate people count
 */
export const validatePeopleCount = (count) => {
  const numCount = parseInt(count, 10);
  if (isNaN(numCount)) {
    return { valid: false, error: 'Numero non valido' };
  }
  if (numCount < 1) {
    return { valid: false, error: 'Minimo 1 persona' };
  }
  if (numCount > 20) {
    return { valid: false, error: 'Massimo 20 persone' };
  }
  return { valid: true, value: numCount };
};

/**
 * Validate assignment quantity
 */
export const validateAssignmentQuantity = (quantity, available, currentAssigned = 0) => {
  const numQuantity = parseInt(quantity, 10);
  if (isNaN(numQuantity)) {
    return { valid: false, error: 'Quantità non valida' };
  }
  if (numQuantity < 0) {
    return { valid: false, error: 'La quantità non può essere negativa' };
  }

  const maxAllowed = available + currentAssigned;
  if (numQuantity > maxAllowed) {
    return {
      valid: false,
      error: `Solo ${maxAllowed} disponibili`,
    };
  }

  return { valid: true, value: numQuantity };
};
