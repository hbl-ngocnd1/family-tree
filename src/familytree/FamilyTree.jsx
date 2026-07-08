import React, { useMemo, useState, useCallback } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
  useReactFlow,
} from "reactflow";
import "reactflow/dist/style.css";

import { buildFamilyLayout, computeLineage, CARD_W, CARD_H } from "./layout";
import { nodeTypes, edgeTypes } from "./nodes";
import "./familytree.css";

/**
 * FamilyTree
 * @param {{ data: import("./layout").FamilyData, title?: string }} props
 */
function FamilyTreeInner({ data, title = "Gia phả" }) {
  const layout = useMemo(() => buildFamilyLayout(data), [data]);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const { setCenter, fitView } = useReactFlow();

  const highlight = useMemo(
    () => (selected ? computeLineage(layout, selected._key) : null),
    [selected, layout]
  );

  const nodes = useMemo(
    () =>
      layout.nodes.map((n) => ({
        ...n,
        selected: selected?._key === n.id,
        data: {
          ...n.data,
          onSelect: setSelected,
          dim: highlight ? !highlight.has(n.id) : false,
        },
      })),
    [layout.nodes, selected, highlight]
  );

  const edges = useMemo(() => {
    if (!highlight) return layout.edges;
    return layout.edges.map((e) => ({
      ...e,
      className:
        highlight.has(e.source) && highlight.has(e.target)
          ? "ft-edge--hl"
          : "ft-edge--dim",
    }));
  }, [layout.edges, highlight]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return data.persons
      .filter((p) => p.fullName.toLowerCase().includes(q))
      .slice(0, 8);
  }, [query, data.persons]);

  const goTo = useCallback(
    (p) => {
      setSelected(p);
      const n = layout.nodes.find((x) => x.id === p._key);
      if (n)
        setCenter(n.position.x + CARD_W / 2, n.position.y + CARD_H / 2, {
          zoom: 1.1,
          duration: 600,
        });
      setQuery("");
    },
    [layout.nodes, setCenter]
  );

  const stats = useMemo(() => {
    const gens = Math.max(...data.persons.map((p) => p.generation));
    return {
      total: data.persons.length,
      gens,
      blood: data.persons.filter((p) => !p.isInMarried).length,
    };
  }, [data.persons]);

  const detail = selected && (
    <DetailPanel
      person={selected}
      layout={layout}
      onSelect={setSelected}
      onClose={() => setSelected(null)}
    />
  );

  return (
    <div className="ft-wrap">
      <header className="ft-topbar">
        <div className="ft-brand">
          <div className="ft-brand__mark">系</div>
          <div>
            <div className="ft-brand__title">{title}</div>
            <div className="ft-brand__sub">
              {stats.gens} đời · {stats.total} nhân khẩu · {stats.blood} huyết thống
            </div>
          </div>
        </div>
        <div className="ft-tools">
          <div className="ft-search">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo tên…"
            />
            {results.length > 0 && (
              <div className="ft-search__pop">
                {results.map((p) => (
                  <button key={p._key} onClick={() => goTo(p)}>
                    <span>{p.fullName}</span>
                    <span className="ft-search__gen">đời {p.generation}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="ft-btn" onClick={() => fitView({ duration: 500 })}>
            Vừa màn hình
          </button>
        </div>
      </header>

      <div className="ft-canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          minZoom={0.05}
          maxZoom={2}
          nodesDraggable={false}
          nodesConnectable={false}
          proOptions={{ hideAttribution: true }}
          onPaneClick={() => setSelected(null)}
        >
          <Background gap={28} size={1} color="var(--ft-grid)" />
          <Controls showInteractive={false} />
          <MiniMap
            pannable
            zoomable
            nodeColor={(n) =>
              n.data.person.gender === "female" ? "#c98a6b" : "#6b7f8f"
            }
            maskColor="rgba(38,32,26,0.72)"
          />
        </ReactFlow>

        {detail}

        <div className="ft-legend">
          <span>
            <i className="ft-lg ft-lg--m" /> Nam
          </span>
          <span>
            <i className="ft-lg ft-lg--f" /> Nữ
          </span>
          <span>
            <i className="ft-lg ft-lg--in" /> Dâu / rể
          </span>
        </div>
      </div>
    </div>
  );
}

function DetailPanel({ person, layout, onSelect, onClose }) {
  const parents = (layout.parentsOf[person._key] || []).map((k) => layout.byKey[k]);
  const kids = (layout.childrenOf[person._key] || []).map((k) => layout.byKey[k]);
  const spouse = layout.spouseOf[person._key]
    ? layout.byKey[layout.spouseOf[person._key]]
    : null;

  const Row = ({ label, people }) =>
    people.length ? (
      <div className="ft-dp__row">
        <div className="ft-dp__label">{label}</div>
        <div className="ft-dp__people">
          {people.map((pp) => (
            <button
              key={pp._key}
              className="ft-dp__chip"
              onClick={() => onSelect(pp)}
            >
              {pp.fullName}
            </button>
          ))}
        </div>
      </div>
    ) : null;

  return (
    <div className="ft-dp">
      <button className="ft-dp__close" onClick={onClose}>
        ×
      </button>
      <div className="ft-dp__gen">Đời thứ {person.generation}</div>
      <h2 className="ft-dp__name">{person.fullName}</h2>
      <div className="ft-dp__meta">
        {person.gender === "female" ? "Nữ" : "Nam"}
        {person.birthPlace ? ` · ${person.birthPlace}` : ""}
      </div>
      <div className="ft-dp__life">
        {person.birthDate} — {person.deathDate || "còn sống"}
      </div>
      <div className="ft-dp__rows">
        {spouse && <Row label="Vợ / chồng" people={[spouse]} />}
        <Row label="Cha mẹ" people={parents} />
        <Row label="Con" people={kids} />
      </div>
    </div>
  );
}

/** Public component — wraps provider so it works standalone. */
export default function FamilyTree(props) {
  return (
    <ReactFlowProvider>
      <FamilyTreeInner {...props} />
    </ReactFlowProvider>
  );
}
