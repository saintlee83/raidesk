import yaml from 'js-yaml';
import { YAMLRoot, Scenario } from '../types';

export interface ParseResult {
  success: boolean;
  scenario?: Scenario;
  error?: string;
}

/**
 * Parse YAML text into a Scenario object
 */
export function parseYAML(yamlText: string): ParseResult {
  if (!yamlText.trim()) {
    return {
      success: false,
      error: 'YAML 텍스트가 비어있습니다.',
    };
  }

  try {
    const parsed = yaml.load(yamlText) as YAMLRoot;
    
    if (!parsed || !parsed.scenario) {
      return {
        success: false,
        error: 'YAML에 "scenario" 키가 없습니다.',
      };
    }

    const scenario = parsed.scenario;

    // Basic validation
    if (!scenario.title) {
      return {
        success: false,
        error: 'scenario.title이 필요합니다.',
      };
    }

    if (!scenario.id) {
      return {
        success: false,
        error: 'scenario.id가 필요합니다.',
      };
    }

    if (!scenario.objectives || !Array.isArray(scenario.objectives)) {
      return {
        success: false,
        error: 'scenario.objectives 배열이 필요합니다.',
      };
    }

    if (!scenario.metadata) {
      return {
        success: false,
        error: 'scenario.metadata가 필요합니다.',
      };
    }

    return {
      success: true,
      scenario,
    };
  } catch (error) {
    return {
      success: false,
      error: `YAML 파싱 오류: ${error instanceof Error ? error.message : String(error)}`,
    };
  }
}


