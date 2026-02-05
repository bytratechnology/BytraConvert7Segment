import './SevenSegmentDisplay.css';

// 7-segment layout (viewBox 0 0 100 140):
//    aaa
//   f   b
//    ggg
//   e   c
//    ddd  dp
// Thứ tự bit: dp(0), a(1), b(2), c(3), d(4), e(5), f(6), g(7)
const SEGMENT_PATHS = [
  { name: 'dp', path: 'M 94 124 L 98 124 L 98 128 L 94 128 Z' }, // bit 0
  { name: 'a', path: 'M 18 12 L 82 12 L 78 20 L 22 20 Z' },     // bit 1
  { name: 'b', path: 'M 88 22 L 92 62 L 88 70 L 84 62 Z' },     // bit 2
  { name: 'c', path: 'M 88 78 L 92 118 L 88 126 L 84 118 Z' },  // bit 3
  { name: 'd', path: 'M 82 132 L 22 132 L 18 124 L 78 124 Z' }, // bit 4
  { name: 'e', path: 'M 12 78 L 16 118 L 12 126 L 8 118 Z' },   // bit 5
  { name: 'f', path: 'M 12 22 L 16 62 L 12 70 L 8 62 Z' },      // bit 6
  { name: 'g', path: 'M 22 68 L 78 68 L 82 76 L 78 84 L 22 84 L 18 76 Z' }, // bit 7
];

export default function SevenSegmentDisplay({ value, isAnode = false, showDp = false, onSegmentClick }) {
  const bits = value !== undefined ? getBits(value, isAnode) : Array(8).fill(0);

  const getSegmentState = (index) => {
    if (index === 0 && !showDp) return false; // dp is bit 0
    return bits[index] === 1;
  };

  return (
    <svg viewBox="0 0 100 140" className="seven-segment">
      {SEGMENT_PATHS.map(({ name, path }, index) => (
        <path
          key={name}
          d={path}
          className={`segment segment-${name} ${getSegmentState(index) ? 'on' : 'off'}`}
          onClick={() => onSegmentClick?.(index)}
        />
      ))}
    </svg>
  );
}

function getBits(value, isAnode) {
  const raw = (value ?? 0) & 0xFF;
  const bits = [];
  for (let i = 0; i < 8; i++) {
    const b = (raw >> i) & 1;
    bits.push(isAnode ? 1 - b : b);
  }
  return bits;
}
