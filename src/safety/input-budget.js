export function executionBudget(inputLength,risk){const base=Math.max(20,Math.min(250,inputLength/8));return Math.round(risk==="high"?base*.35:risk==="medium"?base*.65:base);}
