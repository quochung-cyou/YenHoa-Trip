# Website Du Lịch Bản Yên Hoà

Website giới thiệu du lịch Bản Yên Hoà, Xã Mỹ Lý, Tỉnh Nghệ An - một món quà công nghệ góp phần phát triển du lịch và quảng bá hình ảnh địa phương.

View: https://quochung-cyou.github.io/YenHoa-Trip/

## 🎯 Mục Đích

Website được xây dựng nhằm:
- Cung cấp thông tin đầy đủ, tin cậy về Bản Yên Hoà
- Hỗ trợ khách du lịch tìm hiểu kỹ thông tin trước khi quyết định hành trình
- Quảng bá hình ảnh và văn hóa địa phương
- Thúc đẩy kinh tế du lịch bền vững

## ✨ Tính Năng Nổi Bật

- 🎬 **Video Showcase**: Giới thiệu qua video với hiệu ứng hover đẹp mắt
- 🎨 **Bento Grid**: Bố cục lưới hiện đại với animation mượt mà
- 🎡 **Circular Gallery**: Thư viện ảnh xoay tròn độc đáo
- 🗺️ **Interactive Map**: Bản đồ tương tác với OpenStreetMap
- 📜 **Scroll Reveal**: Hiệu ứng xuất hiện khi cuộn trang
- ❓ **FAQ Section**: Câu hỏi thường gặp với animation mở/đóng
- 🖼️ **Media Hover Effects**: Tất cả ảnh/video đều có animation khi hover
- 📱 **Responsive Design**: Tối ưu cho desktop (yêu cầu chính)
- 🎯 **User-Friendly**: Giao diện thân thiện, dễ sử dụng
- ⚡ **Performance**: Tối ưu tốc độ tải trang

## 🛠️ Công Nghệ Sử Dụng

- **Next.js 16** - Framework React hiện đại với App Router
- **TypeScript** - Phát triển type-safe
- **Tailwind CSS 4** - Styling utility-first
- **Framer Motion** - Animation mượt mà, chuyên nghiệp
- **OpenStreetMap** - Bản đồ tương tác miễn phí
- **Static Export** - Xuất tĩnh để deploy dễ dàng

## Getting Started

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
```

This will generate a static export in the `out` directory.

## Deployment

The site is configured for static export and can be deployed to:

- **Vercel**: Push to GitHub and connect to Vercel
- **Netlify**: Drag and drop the `out` folder
- **GitHub Pages**: Upload the `out` folder contents
- **Any static hosting**: Upload the `out` folder

### CI/CD Configuration

The project is ready for CI/CD with:
- ESLint disabled during builds (`ignoreDuringBuilds: true`)
- Static export enabled (`output: 'export'`)
- Unoptimized images for static hosting

## Project Structure

```
├── app/
│   ├── page.tsx          # Main landing page
│   ├── layout.tsx        # Root layout with metadata
│   └── globals.css       # Global styles
├── components/
│   ├── hero-section.tsx
│   ├── navigation.tsx
│   ├── destinations-section.tsx
│   ├── destination-card.tsx
│   ├── parallax-section.tsx
│   ├── experience-section.tsx
│   ├── gallery-section.tsx
│   └── footer.tsx
├── lib/
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## Customization

### Images
Replace the Unsplash URLs in components with your own images:
- `hero-section.tsx`
- `destinations-section.tsx`
- `experience-section.tsx`
- `gallery-section.tsx`

### Content
Update destination data in:
- `components/destinations-section.tsx`
- `components/experience-section.tsx`

### Styling
Modify colors and fonts in:
- `app/globals.css`
- `app/layout.tsx`

## License

MIT
