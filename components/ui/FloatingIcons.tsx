import { iconData } from "./iconData";

/* Icons drifting behind the page.
   Each row: name in iconData.ts, color, left %, top %, size px, seconds per float */
const icons = [
  ["claude", "#d97757", 5, 14, 52, 9],
  ["python", "#3776ab", 89, 10, 56, 11],
  ["vscode", "#007acc", 8, 46, 48, 12],
  ["openai", "#1d1a16", 91, 40, 50, 10],
  ["react", "#149eca", 4, 78, 54, 13],
  ["github", "#1d1a16", 88, 70, 46, 9],
  ["typescript", "#3178c6", 20, 90, 40, 11],
  ["nextdotjs", "#1d1a16", 76, 91, 44, 12],
] as const;

export default function FloatingIcons() {
  return (
    <div className="floating-icons" aria-hidden="true">
      {icons.map(([name, color, x, y, size, time], i) => (
        <span
          key={name}
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: size,
            height: size,
            backgroundColor: color,
            maskImage: `url("${iconData[name]}")`,
            animationDuration: `${time}s`,
            animationDelay: `-${i * 1.7}s`,
          }}
        />
      ))}
    </div>
  );
}
