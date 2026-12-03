type StreamInput = Record<string, unknown>;

const modes: Record<string, { syncMode: 'full_refresh' | 'incremental'; destinationSyncMode: 'append' | 'overwrite' | 'append_dedup' | 'overwrite_dedup' }> = {
  full_refresh_append: { syncMode: 'full_refresh', destinationSyncMode: 'append' },
  full_refresh_overwrite: { syncMode: 'full_refresh', destinationSyncMode: 'overwrite' },
  full_refresh_overwrite_deduped: { syncMode: 'full_refresh', destinationSyncMode: 'overwrite_dedup' },
  incremental_append: { syncMode: 'incremental', destinationSyncMode: 'append' },
  incremental_deduped_history: { syncMode: 'incremental', destinationSyncMode: 'append_dedup' },
};

/**
 * Airbyte's public v1 Connections API expects flat StreamConfiguration
 * objects inside configurations.streams. The nested { stream, config } shape
 * belongs to the legacy/internal catalog API and is rejected by /v1/connections.
 */
export function buildConfiguredStreams(streams: StreamInput[]) {
  if (!streams.length) throw new Error('Select at least one stream.');
  return streams.map((entry, index) => {
    const name = String(entry.name ?? '').trim();
    const namespace = entry.namespace == null ? undefined : String(entry.namespace);
    const mode = modes[String(entry.syncMode ?? '')];
    const sourceDefinedCursorField = entry.sourceDefinedCursorField === true;
    if (!name || !mode) throw new Error(`Stream ${index + 1} is missing a name or has an unsupported sync mode.`);

    const cursorField = Array.isArray(entry.cursorField) ? entry.cursorField.map(String) : [];
    const primaryKey = Array.isArray(entry.primaryKey)
      ? entry.primaryKey.map(value => Array.isArray(value) ? value.map(String) : [String(value)])
      : [];

    if (mode.syncMode === 'incremental' && cursorField.length === 0 && !sourceDefinedCursorField) {
      throw new Error(`Incremental stream "${name}" requires a cursor field.`);
    }
    if (mode.destinationSyncMode.endsWith('_dedup') && primaryKey.length === 0 && !sourceDefinedCursorField) {
      throw new Error(`Deduplicated stream "${name}" requires a primary key.`);
    }

    return {
      name,
      ...(namespace ? { namespace } : {}),
      syncMode: mode.syncMode,
      destinationSyncMode: mode.destinationSyncMode,
      ...(cursorField.length && !sourceDefinedCursorField ? { cursorField } : {}),
      // Airbyte only accepts user-supplied primaryKey when the source does not
      // define its own cursor field; source-defined keys are inferred by Airbyte.
      ...(primaryKey.length && !sourceDefinedCursorField ? { primaryKey } : {}),
    };
  });
}
