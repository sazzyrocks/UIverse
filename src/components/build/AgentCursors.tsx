import { useBuildRefs } from './BuildProvider';

/**
 * Document-space overlay mount point where BuildProvider renders
 * all 12 imperative cursors and growing selection marquees.
 * Must be placed as a child inside the `position: relative` root wrapper with `pageRef`.
 */
export function AgentCursors() {
  const { layerRef } = useBuildRefs();
  return <div ref={layerRef} aria-hidden="true" className="uiverse-build-layer" />;
}

export default AgentCursors;
