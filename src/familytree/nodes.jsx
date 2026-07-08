import React, { memo } from "react";
import { Handle, Position, BaseEdge } from "reactflow";
import { CARD_W, CARD_H } from "./layout";

/* ---- Person node ---- */
export const PersonNode = memo(function PersonNode({ data, selected }) {
  const p = data.person;
  const female = p.gender === "female";
  const alive = !p.deathDate;
  const birth = p.birthDate?.slice(0, 4);
  const death = p.deathDate?.slice(0, 4);

  const cls = [
    "ft-person",
    female ? "ft-person--f" : "ft-person--m",
    p.isInMarried ? "ft-person--in" : "",
    selected ? "ft-person--sel" : "",
    data.dim ? "ft-person--dim" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls} onClick={() => data.onSelect?.(p)} title={p.fullName}>
      {/* handles are invisible anchor points for edges */}
      <Handle id="t" type="target" position={Position.Top} />
      <Handle id="b" type="source" position={Position.Bottom} />
      <Handle id="l" type="target" position={Position.Left} />
      <Handle id="r" type="source" position={Position.Right} />

      <span className="ft-person__gen">{p.generation}</span>
      <div className="ft-person__name">{p.fullName}</div>
      <div className="ft-person__place">{p.birthPlace}</div>
      <div className="ft-person__dates">
        {birth} <span className="ft-dash">–</span>{" "}
        {alive ? <span className="ft-alive">nay</span> : death}
      </div>
    </div>
  );
});

/* ---- Marriage edge (horizontal connector) ---- */
export function MarriageEdge({ sourceX, sourceY, targetX, targetY }) {
  const y = (sourceY + targetY) / 2;
  return (
    <path
      className="ft-edge-marriage"
      d={`M ${sourceX} ${y} L ${targetX} ${y}`}
      fill="none"
    />
  );
}

/* ---- Lineage edge (orthogonal elbow parent -> child) ---- */
export function LineageEdge({ id, sourceX, sourceY, targetX, targetY }) {
  const midY = sourceY + (targetY - sourceY) / 2;
  const path = `M ${sourceX} ${sourceY} L ${sourceX} ${midY} L ${targetX} ${midY} L ${targetX} ${targetY}`;
  return <BaseEdge id={id} path={path} className="ft-edge-lineage" />;
}

export const nodeTypes = { person: PersonNode };
export const edgeTypes = { marriage: MarriageEdge, lineage: LineageEdge };
