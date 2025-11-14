import { OptionPlan, ValidationResult, Scenario } from '../types';

/**
 * Enforces that all required fields are present in an option plan
 */
export function enforceFields(option: OptionPlan): ValidationResult {
  const missing: string[] = [];
  
  if (!option.assumptions?.length) missing.push('assumptions');
  if (!option.sources?.length) missing.push('sources');
  if (!option.risks?.length) missing.push('risks');
  if (!option.metrics?.length) missing.push('metrics');
  
  return { ok: missing.length === 0, missing };
}

/**
 * Validates basic scenario structure
 */
export function validateScenario(scenario: Scenario | undefined): ValidationResult {
  const missing: string[] = [];
  
  if (!scenario) {
    missing.push('scenario');
    return { ok: false, missing };
  }
  
  if (!scenario.title) missing.push('scenario.title');
  if (!scenario.id) missing.push('scenario.id');
  if (!scenario.objectives?.length) missing.push('scenario.objectives');
  if (!scenario.metadata) missing.push('scenario.metadata');
  
  return { ok: missing.length === 0, missing };
}


