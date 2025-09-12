import { evaluate } from 'mathjs';

// Utility helpers (ported from the client logic)
export const normalizeForEval = (s = '') => {
  let t = String(s).trim();
  if (!t) return t;
  t = t
    .replace(/\u2212/g, '-')
    .replace(/\\left|\\right/g, '')
    .replace(/[×⋅·]/g, '*')
    .replace(/\\(?:times|cdot)/g, '*')
    .replace(/\s+/g, '')
    .replace(/\)\(/g, ')*(')
    .replace(/([0-9])([a-zA-Z(])/g, '$1*$2')
    .replace(/(\))([a-zA-Z0-9])/g, '$1*$2')
    .replace(/^\$(.*)\$$/, '$1');
  return t;
};

export const extractVars = (expr) => {
  const names = (expr.match(/[a-zA-Z]+/g) || []);
  const skip = new Set(['e', 'pi', 'sin', 'cos', 'tan', 'log', 'sqrt']);
  return Array.from(new Set(names.filter((n) => !skip.has(n))));
};

export const isEquivalentAnswer = (userInput, expectedList = []) => {
  const u = normalizeForEval(userInput);
  for (const expected of expectedList) {
    const e = normalizeForEval(expected);
    if (!u || !e) continue;
    try {
      const vars = Array.from(new Set([...extractVars(u), ...extractVars(e)]));
      if (vars.length === 0) {
        const vu = evaluate(u);
        const ve = evaluate(e);
        if (Number.isFinite(vu) && Number.isFinite(ve) && Math.abs(vu - ve) < 1e-9) return true;
        continue;
      }
      let allMatch = true;
      for (let i = 0; i < 6; i++) {
        const scope = {};
        for (const v of vars) {
          let val = Math.floor(Math.random() * 21) - 10;
          if (val === 0) val = 2;
          scope[v] = val;
        }
        const vu = evaluate(u, scope);
        const ve = evaluate(e, scope);
        if (!Number.isFinite(vu) || !Number.isFinite(ve) || Math.abs(vu - ve) > 1e-6) {
          allMatch = false;
          break;
        }
      }
      if (allMatch) return true;
    } catch (err) {}
  }
  return false;
};

export const generateId = (prefix = '') => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2,8)}`;

// create slug id from name and ensure uniqueness
export const slugify = (s = '') => String(s || '')
  .toLowerCase()
  .trim()
  .replace(/[\s_]+/g, '-')
  .replace(/[^a-z0-9-]/g, '')
  .replace(/-+/g, '-')
  .replace(/^-|-$/g, '');
