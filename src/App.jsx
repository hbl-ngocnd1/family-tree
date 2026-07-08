import React from "react";
import { FamilyTree, sampleFamilyData } from "./familytree";

/**
 * Demo usage.
 *
 * In your real app, fetch data from your ArangoDB-backed API instead:
 *
 *   const [data, setData] = React.useState(null);
 *   React.useEffect(() => {
 *     fetch(`/api/tree/${rootKey}`).then(r => r.json()).then(setData);
 *   }, [rootKey]);
 *   if (!data) return <Spinner/>;
 *   return <FamilyTree data={data} title="Dòng họ Nguyễn" />;
 *
 * The API must return: { rootKey, persons[], parentEdges[], marriageEdges[] }
 */
export default function App() {
  return (
    <div style={{ position: "fixed", inset: 0 }}>
      <FamilyTree data={sampleFamilyData} title="Gia Phả · Dòng họ Nguyễn" />
    </div>
  );
}
