// Filter types and utilities for the Faceted Chips filter system

import { parseLooseDateTime } from "../../lib/date-utils";
import {
  ALL_STATUSES,
  CLIENT_TYPES,
  EVENT_TYPES,
  SOURCE_CONFIG,
  TRIP_TYPE_LABELS,
  type Lead,
} from "../table-variants/types";

export type FilterField = 'status' | 'source' | 'tripType' | 'tripStart' | 'tripEnd' | 'fromLoc' | 'toLoc' | 'pax' | 'created' | 'clientType' | 'eventType' | 'priority';

export type FilterOperator =
  | 'is'
  | 'is_not'
  | 'contains'
  | 'not_contains'
  | 'is_any_of'
  | 'is_none_of'
  | 'gt'
  | 'lt'
  | 'gte'
  | 'lte'
  | 'before'
  | 'after'
  | 'is_empty'
  | 'is_not_empty';

export interface FilterCondition {
  id: string;
  field: FilterField;
  operator: FilterOperator;
  value: string | string[] | number;
}

export interface FilterGroup {
  id: string;
  logic: 'and' | 'or';
  conditions: FilterCondition[];
}

export interface FilterState {
  logic: 'and' | 'or';
  groups: FilterGroup[];
}

// Field metadata
export const FIELD_META: Record<FilterField, { label: string; icon: string; type: 'enum' | 'text' | 'number' | 'date' }> = {
  status:     { label: 'Status',           icon: 'circle',    type: 'enum' },
  source:     { label: 'Source',           icon: 'signal',    type: 'enum' },
  tripType:   { label: 'Trip Type',        icon: 'route',     type: 'enum' },
  tripStart:  { label: 'Trip Start',       icon: 'calendar',  type: 'date' },
  tripEnd:    { label: 'Trip End',         icon: 'calendar',  type: 'date' },
  fromLoc:    { label: 'Pickup Location',  icon: 'map-pin',   type: 'text' },
  toLoc:      { label: 'Dropoff Location', icon: 'map-pin',   type: 'text' },
  pax:        { label: 'Passengers',       icon: 'users',     type: 'number' },
  created:    { label: 'Created Date',     icon: 'clock',     type: 'date' },
  clientType: { label: 'Client Type',      icon: 'building',  type: 'enum' },
  eventType:  { label: 'Event Type',       icon: 'tag',       type: 'enum' },
  priority:   { label: 'Priority',         icon: 'flag',      type: 'enum' },
};

export const FIELD_OPTIONS: FilterField[] = ['status', 'source', 'tripType', 'tripStart', 'tripEnd', 'fromLoc', 'toLoc', 'pax', 'created', 'clientType', 'eventType', 'priority'];

export const ENUM_VALUES: Record<string, string[]> = {
  status: [...ALL_STATUSES],
  source: Object.keys(SOURCE_CONFIG),
  tripType: Object.keys(TRIP_TYPE_LABELS),
  clientType: [...CLIENT_TYPES],
  eventType: [...EVENT_TYPES],
  priority: ['Low', 'Medium', 'High'],
};

export function getOperatorsForField(field: FilterField): { value: FilterOperator; label: string }[] {
  const meta = FIELD_META[field];
  switch (meta.type) {
    case 'enum':
      return [
        { value: 'is', label: 'is' },
        { value: 'is_not', label: 'is not' },
        { value: 'is_any_of', label: 'is any of' },
        { value: 'is_none_of', label: 'is none of' },
        { value: 'is_empty', label: 'is empty' },
        { value: 'is_not_empty', label: 'is not empty' },
      ];
    case 'text':
      return [
        { value: 'contains', label: 'contains' },
        { value: 'not_contains', label: 'does not contain' },
        { value: 'is', label: 'is exactly' },
        { value: 'is_not', label: 'is not' },
        { value: 'is_empty', label: 'is empty' },
        { value: 'is_not_empty', label: 'is not empty' },
      ];
    case 'number':
      return [
        { value: 'is', label: 'equals' },
        { value: 'is_not', label: 'does not equal' },
        { value: 'gt', label: 'greater than' },
        { value: 'lt', label: 'less than' },
        { value: 'gte', label: 'at least' },
        { value: 'lte', label: 'at most' },
        { value: 'is_empty', label: 'is empty' },
        { value: 'is_not_empty', label: 'is not empty' },
      ];
    case 'date':
      return [
        { value: 'is', label: 'is' },
        { value: 'before', label: 'is before' },
        { value: 'after', label: 'is after' },
        { value: 'is_empty', label: 'is empty' },
        { value: 'is_not_empty', label: 'is not empty' },
      ];
    default:
      return [{ value: 'is', label: 'is' }];
  }
}

let _counter = 0;
export function generateId(): string {
  _counter++;
  return `f_${Date.now()}_${_counter}`;
}

export function createEmptyCondition(field?: FilterField): FilterCondition {
  const f = field || 'status';
  const ops = getOperatorsForField(f);
  return {
    id: generateId(),
    field: f,
    operator: ops[0].value,
    value: '',
  };
}

export function createEmptyGroup(): FilterGroup {
  return {
    id: generateId(),
    logic: 'and',
    conditions: [createEmptyCondition()],
  };
}

// Apply filter conditions to a lead
export function applyFilters(lead: Lead, groups: FilterGroup[], topLogic: 'and' | 'or'): boolean {
  if (groups.length === 0) return true;

  const groupResults = groups.map(group => {
    if (group.conditions.length === 0) return true;

    const conditionResults = group.conditions.map(cond => evaluateCondition(lead, cond));

    if (group.logic === 'and') {
      return conditionResults.every(Boolean);
    } else {
      return conditionResults.some(Boolean);
    }
  });

  if (topLogic === 'and') {
    return groupResults.every(Boolean);
  } else {
    return groupResults.some(Boolean);
  }
}

function getLeadValue(lead: Lead, field: FilterField): string | number {
  switch (field) {
    case 'status': return lead.status || '';
    case 'source': return lead.source || '';
    case 'tripType': return lead.tripType || '';
    case 'tripStart': return lead.tripStart || '';
    case 'tripEnd': return lead.tripEnd || '';
    case 'fromLoc': return lead.fromLoc || '';
    case 'toLoc': return lead.toLoc || '';
    case 'pax': return lead.pax ?? '';
    case 'created': return lead.created || '';
    case 'clientType': return lead.clientType || '';
    case 'eventType': return lead.eventType || '';
    case 'priority': return lead.priority || '';
    default: return '';
  }
}

function isSameCalendarDay(aTs: number, bTs: number): boolean {
  const a = new Date(aTs);
  const b = new Date(bTs);
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function evaluateCondition(lead: Lead, cond: FilterCondition): boolean {
  const leadVal = getLeadValue(lead, cond.field);
  const condVal = cond.value;

  // Empty value conditions
  if (cond.operator === 'is_empty') {
    return leadVal === '';
  }
  if (cond.operator === 'is_not_empty') {
    return leadVal !== '';
  }

  // If no value set yet, pass through
  if (condVal === '' || (Array.isArray(condVal) && condVal.length === 0)) return true;

  const meta = FIELD_META[cond.field];

  if (meta.type === 'enum') {
    const leadStr = String(leadVal).toLowerCase();
    switch (cond.operator) {
      case 'is':
        return leadStr === String(condVal).toLowerCase();
      case 'is_not':
        return leadStr !== String(condVal).toLowerCase();
      case 'is_any_of':
        return Array.isArray(condVal) && condVal.some(v => v.toLowerCase() === leadStr);
      case 'is_none_of':
        return Array.isArray(condVal) && !condVal.some(v => v.toLowerCase() === leadStr);
      default:
        return true;
    }
  }

  if (meta.type === 'text') {
    const leadStr = String(leadVal).toLowerCase();
    const condStr = String(condVal).toLowerCase();
    switch (cond.operator) {
      case 'contains':
        return leadStr.includes(condStr);
      case 'not_contains':
        return !leadStr.includes(condStr);
      case 'is':
        return leadStr === condStr;
      case 'is_not':
        return leadStr !== condStr;
      default:
        return true;
    }
  }

  if (meta.type === 'number') {
    const leadNum = Number(leadVal);
    const condNum = Number(condVal);
    if (isNaN(condNum)) return true;
    switch (cond.operator) {
      case 'is':
        return leadNum === condNum;
      case 'is_not':
        return leadNum !== condNum;
      case 'gt':
        return leadNum > condNum;
      case 'lt':
        return leadNum < condNum;
      case 'gte':
        return leadNum >= condNum;
      case 'lte':
        return leadNum <= condNum;
      default:
        return true;
    }
  }

  if (meta.type === 'date') {
    const leadTs = parseLooseDateTime(String(leadVal));
    const condTs = parseLooseDateTime(String(condVal));
    switch (cond.operator) {
      case 'is':
        if (condTs === null) return true;
        if (leadTs === null) return false;
        return isSameCalendarDay(leadTs, condTs);
      case 'before':
        if (condTs === null) return true;
        if (leadTs === null) return false;
        return leadTs < condTs;
      case 'after':
        if (condTs === null) return true;
        if (leadTs === null) return false;
        return leadTs > condTs;
      default:
        return true;
    }
  }

  return true;
}
