import { useMemo } from 'react';
import { parseImportPayload } from '@cyoda/workflow-core';
import { WorkflowViewer } from '@cyoda/workflow-viewer';
import type { LayoutResult } from '@cyoda/workflow-viewer';
import upstream from '../data/upstream.json';

// cyoda-go release line the site targets, e.g. "v0.9" for 0.9.1.
const dialectVersion = `v${upstream.cyodaGo.version.split('.').slice(0, 2).join('.')}`;

interface WorkflowDisplayProps {
  workflowJson: string;
  className?: string;
  compact?: boolean;
}

/** Lightweight, read-only workflow display used in the website example. */
export default function WorkflowDisplay({ workflowJson, className, compact = false }: WorkflowDisplayProps) {
  const parsed = useMemo(() => parseImportPayload(workflowJson), [workflowJson]);
  const layout = useMemo<LayoutResult | undefined>(() => {
    if (!compact || !parsed.document) return undefined;

    const positions = new Map<string, { id: string; x: number; y: number; width: number; height: number }>();
    // Vertical layout: the straight-through path (INITIATED → VALIDATING →
    // SETTLEMENT → SETTLED) is a single column, with the manual-review loop on
    // the right and the exception/repair loop mirrored on the left, so no
    // transition crosses another.
    const coordinates: Record<string, [number, number]> = {
      INITIATED: [220, 0],
      VALIDATING: [220, 150],
      REVIEW: [440, 300],
      EXCEPTION: [0, 300],
      SETTLEMENT: [220, 450],
      SETTLED: [220, 600],
    };

    for (const [id, pointer] of Object.entries(parsed.document.meta.ids.states)) {
      const [x, y] = coordinates[pointer.state] ?? [0, 0];
      positions.set(id, { id, x, y, width: 144, height: 72 });
    }

    return { positions, width: 584, height: 672 };
  }, [compact, parsed.document]);

  if (!parsed.document) {
    return (
      <div className="workflow-display__error" role="status">
        <strong>Workflow could not be displayed.</strong>
        <span>{parsed.issues?.[0]?.message ?? 'The supplied workflow JSON did not parse.'}</span>
      </div>
    );
  }

  return (
    <WorkflowViewer
      document={parsed.document}
      width="100%"
      height="100%"
      surface="website"
      layoutMode="embedded"
      interaction="none"
      className={className}
      dialectVersion={dialectVersion}
      {...(layout ? { layout } : {})}
    />
  );
}
