// Reconstruct lineage from ingested logs
export function reconstructLineageFromLogs(logs) {
  const nodes = [];
  const edges = [];

  // Example lineage: User → KYC check → Profile snapshot v3 → Risk model v2 → Decision: APPROVED
  // This is a simplified reconstruction - in production, this would be more sophisticated

  // Find user-related events
  const userEvents = logs.filter(log =>
    log.entries?.some(entry =>
      entry.userId || entry.user_id || entry.user || entry.eventName?.includes('User')
    )
  );

  // Find KYC events
  const kycEvents = logs.filter(log =>
    log.entries?.some(entry =>
      entry.eventName?.includes('KYC') ||
      entry.type === 'kyc' ||
      entry.action?.includes('kyc')
    )
  );

  // Find profile/snapshot events
  const profileEvents = logs.filter(log =>
    log.entries?.some(entry =>
      entry.type === 'profile' ||
      entry.eventName?.includes('Profile') ||
      entry.snapshot
    )
  );

  // Find model inference events
  const modelEvents = logs.filter(log =>
    log.type === 'model_inference' ||
    log.entries?.some(entry =>
      entry.model || entry.modelVersion || entry.inference
    )
  );

  // Find decision events
  const decisionEvents = logs.filter(log =>
    log.entries?.some(entry =>
      entry.decision || entry.status === 'APPROVED' || entry.status === 'REJECTED'
    )
  );

  // Build nodes
  if (userEvents.length > 0) {
    nodes.push({
      id: 'user',
      label: 'User',
      type: 'user',
      timestamp: userEvents[0].uploadedAt,
    });
  }

  if (kycEvents.length > 0) {
    nodes.push({
      id: 'kyc',
      label: 'KYC Check',
      type: 'process',
      timestamp: kycEvents[0].uploadedAt,
    });
    if (userEvents.length) edges.push({
      from: 'user',
      to: 'kyc',
      type: 'triggers',
      timestamp: kycEvents[0].uploadedAt,
      evidence: `Found in ${kycEvents[0].filename}`,
    });
  }

  if (profileEvents.length > 0) {
    const version = profileEvents[0].entries?.[0]?.version;
    nodes.push({
      id: 'profile',
      label: 'Profile Snapshot',
      type: 'data',
      version: version ? `v${version}` : null,
      timestamp: profileEvents[0].uploadedAt,
    });
    if (kycEvents.length > 0) {
      edges.push({
        from: 'kyc',
        to: 'profile',
        type: 'creates',
        timestamp: profileEvents[0].uploadedAt,
        evidence: `Found in ${profileEvents[0].filename}`,
      });
    }
  }

  if (modelEvents.length > 0) {
    const modelVersion = modelEvents[0].entries?.[0]?.modelVersion ||
                        modelEvents[0].entries?.[0]?.version;
    nodes.push({
      id: 'model',
      label: 'Risk Model',
      type: 'model',
      version: modelVersion ? `v${modelVersion}` : null,
      timestamp: modelEvents[0].uploadedAt,
    });
    if (profileEvents.length > 0) {
      edges.push({
        from: 'profile',
        to: 'model',
        type: 'feeds',
        timestamp: modelEvents[0].uploadedAt,
        evidence: `Found in ${modelEvents[0].filename}`,
      });
    }
  }

  if (decisionEvents.length > 0) {
    const entry = decisionEvents[0].entries.find(e => e.decision || ['APPROVED', 'REJECTED'].includes(e.status));
    const decision = entry.decision || entry.status;
    nodes.push({
      id: 'decision',
      label: `Decision: ${decision}`,
      type: 'decision',
      timestamp: decisionEvents[0].uploadedAt,
    });
    if (modelEvents.length > 0) {
      edges.push({
        from: 'model',
        to: 'decision',
        type: 'produces',
        timestamp: decisionEvents[0].uploadedAt,
        evidence: `Found in ${decisionEvents[0].filename}`,
      });
    }
  }

  // If no specific events found, create a generic lineage
  if (nodes.length === 0 && logs.length > 0) {
    nodes.push({
      id: 'start',
      label: 'Log Ingestion',
      type: 'process',
      timestamp: logs[0].uploadedAt,
    });

    logs.forEach((log, idx) => {
      if (idx > 0) {
        nodes.push({
          id: `log_${idx}`,
          label: log.filename,
          type: 'data',
          timestamp: log.uploadedAt,
        });
        edges.push({
          from: idx === 1 ? 'start' : `log_${idx - 1}`,
          to: `log_${idx}`,
          type: 'follows',
          timestamp: log.uploadedAt,
        });
      }
    });
  }

  return {
    nodes,
    edges,
    note: 'Inferred relationships across sample logs. Upload times may differ from event times.',
    reconstructedAt: new Date().toISOString(),
    sourceLogs: logs.map(log => ({
      id: log.id,
      filename: log.filename,
      type: log.type,
    })),
  };
}
