/* Two halves of a sheet that rip apart. The jagged edge is shared by both. */
const edge = [50, 53, 48, 52, 47, 51, 46, 52, 49, 54, 48, 51, 47, 53, 49, 52, 50];
const points = edge.map((x, i) => `${x}% ${(i * 100) / (edge.length - 1)}%`);

const left = `polygon(0% 0%, ${points.join(", ")}, 0% 100%)`;
const right = `polygon(100% 0%, ${points.join(", ")}, 100% 100%)`;

export default function Tear() {
  return (
    <>
      <div className="tear-half tear-left" style={{ clipPath: left }} />
      <div className="tear-half tear-right" style={{ clipPath: right }} />
    </>
  );
}
