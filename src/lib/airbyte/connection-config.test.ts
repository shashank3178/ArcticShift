import { describe, expect, it } from 'vitest';
import { buildConfiguredStreams } from './connection-config';

describe('Airbyte public v1 connection stream payloads', () => {
  it('uses flat stream configuration fields', () => {
    expect(buildConfiguredStreams([{ name: 'orders', namespace: 'public', syncMode: 'full_refresh_append' }])).toEqual([{
      name: 'orders',
      namespace: 'public',
      syncMode: 'full_refresh',
      destinationSyncMode: 'append',
    }]);
  });

  it('requires a cursor for incremental syncs without a source-defined cursor', () => {
    expect(() => buildConfiguredStreams([{ name: 'orders', syncMode: 'incremental_append' }])).toThrow(/cursor field/);
  });

  it('allows Airbyte to use a source-defined cursor without sending a user cursor', () => {
    expect(buildConfiguredStreams([{
      name: 'orders',
      syncMode: 'incremental_append',
      sourceDefinedCursorField: true,
    }])).toEqual([{
      name: 'orders',
      syncMode: 'incremental',
      destinationSyncMode: 'append',
    }]);
  });

  it('requires a primary key for deduplicated syncs when the source does not define the cursor', () => {
    expect(() => buildConfiguredStreams([{
      name: 'orders',
      syncMode: 'incremental_deduped_history',
      cursorField: ['updated_at'],
    }])).toThrow(/primary key/);
  });

  it('preserves cursor and composite primary-key fields for user-defined cursor streams', () => {
    expect(buildConfiguredStreams([{
      name: 'orders',
      syncMode: 'incremental_deduped_history',
      cursorField: ['updated_at'],
      primaryKey: [['tenant_id'], ['order_id']],
    }])[0]).toEqual({
      name: 'orders',
      syncMode: 'incremental',
      destinationSyncMode: 'append_dedup',
      cursorField: ['updated_at'],
      primaryKey: [['tenant_id'], ['order_id']],
    });
  });

  it('does not send a primary key when the source defines its own cursor', () => {
    expect(buildConfiguredStreams([{
      name: 'orders',
      syncMode: 'incremental_deduped_history',
      sourceDefinedCursorField: true,
      primaryKey: [['id']],
    }])[0]).toEqual({
      name: 'orders',
      syncMode: 'incremental',
      destinationSyncMode: 'append_dedup',
    });
  });
});
