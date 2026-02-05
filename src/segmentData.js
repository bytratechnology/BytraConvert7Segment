/**
 * Mapping 7-segment LED display
 * Bit order: dp(0), a(1), b(2), c(3), d(4), e(5), f(6), g(7)
 * Layout:
 *    aaa
 *   f   b
 *    ggg
 *   e   c
 *    ddd   dp
 */

export const SEGMENT_NAMES = ['dp', 'a', 'b', 'c', 'd', 'e', 'f', 'g'];

// Common Cathode: 1 = segment ON (active high)
// Giá trị được chuyển đổi từ thứ tự cũ (a,b,c,d,e,f,g,dp) sang mới (dp,a,b,c,d,e,f,g)
// Công thức: newValue = ((oldValue & 0x7F) << 1) | ((oldValue >> 7) & 1)
export const CATHODE_MAP = {
  '0': 0x7E, '1': 0x0C, '2': 0xB6, '3': 0x9E, '4': 0xCC,
  '5': 0xDA, '6': 0xFA, '7': 0x0E, '8': 0xFE, '9': 0xDE,
  'A': 0xEE, 'b': 0xF8, 'C': 0x72, 'd': 0xBC, 'E': 0xF2,
  'F': 0xE2, '-': 0x80, '_': 0x10, ' ': 0x00
};

// Common Anode: 0 = segment ON (active low) - invert cathode
export const getAnodeValue = (cathodeValue) => 0xFF ^ cathodeValue;

export const getSegmentBits = (value) => {
  return SEGMENT_NAMES.map((_, i) => (value >> i) & 1);
};

export const isValidChar = (char) => {
  return char in CATHODE_MAP || char === '';
};
