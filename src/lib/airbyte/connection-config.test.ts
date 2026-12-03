import { describe, expect, it } from 'vitest';
import { buildConfiguredStreams } from './connection-config';

describe('Airbyte connection stream payloads', () => {
  it('separates stream identity from sync configuration', () => {
    expect(buildConfiguredStreams([{ name: 'orders', namespace: 'public', syncMode: 'full_refresh_append' }])).toEqual([{
      stream: { name: 'orders', namespace: 'public' },
      config: { selected: true, syncMode: 'full_refresh', destinationSyncMode: 'append' },
    }]);
  });

  it('requires a cursor for incremental syncs', () => {
    expect(() => buildConfiguredStreams([{ name: 'orders', syncMode: 'incremental_append' }])).toThrow(/cursor field/);
  });

  it('requires a primary key for deduplicated syncs', () => {
    expect(() => buildConfiguredStreams([{ name: 'orders', syncMode: 'incremental_deduped_history', cursorField: ['updated_at'] }])).toThrow(/primary key/);
  });

  it('preserves cursor and composite primary-key fields', () => {
    expect(buildConfiguredStreams([{
      name: 'orders',
      syncMode: 'incremental_deduped_history',
      cursorField: ['updated_at'],
      primaryKey: [['tenant_id'], ['order_id']],
    }])[0].config).toEqual({
      selected: true,
      syncMode: 'incremental',
      destinationSyncMode: 'append_dedup',
      cursorField: ['updated_at'],
      primaryKey: [['tenant_id'], ['order_id']],
    });
  });
});
