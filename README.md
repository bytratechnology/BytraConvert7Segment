# Bytra Convert 7 Segments

Ứng dụng web React.js để tạo và chuyển đổi mã LED 7 đoạn.

## Tính năng

- **LED 7 đoạn trực quan**: Hiển thị ký tự với hiệu ứng LED xanh
- **Chọn ký tự**: 0-9, A-F, dấu gạch ngang (-), gạch dưới (_)
- **Common Cathode / Common Anode**: Chuyển đổi logic cho 2 loại LED
- **Mã nhị phân (8-bit)**: Hiển thị với nhãn từng bit (a, b, c, d, e, f, g, dp)
- **Mã Hex**: Giá trị hexadecimal
- **Dấu chấm (DP)**: Bật/tắt segment thập phân
- **Tùy chỉnh**: Click vào từng đoạn để bật/tắt thủ công

## Chạy ứng dụng

```bash
npm install
npm run dev
```

Mở http://localhost:5173 trong trình duyệt.

## Build

```bash
npm run build
```

## Ánh xạ bit

| Bit | Đoạn | Vị trí        |
|-----|------|---------------|
| 0   | a    | Ngang trên    |
| 1   | b    | Dọc phải trên |
| 2   | c    | Dọc phải dưới |
| 3   | d    | Ngang dưới    |
| 4   | e    | Dọc trái dưới |
| 5   | f    | Dọc trái trên |
| 6   | g    | Ngang giữa    |
| 7   | dp   | Dấu chấm      |
