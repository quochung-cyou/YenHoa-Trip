import { Navigation } from '@/components/navigation'
import { PageHeader } from '@/components/page-header'
import { Footer } from '@/components/footer'
import { ExperienceContent } from '@/components/experience-content'

export default function VanHoaPage() {
  const experiences = [
    {
      title: 'Thăm Tháp Cổ Xốp Lợt',
      description: 'Khám phá di tích kiến trúc cấp tỉnh có tuổi đời 350-400 năm, cao 30m với phù điêu Phật giáo tinh xảo. Tháp được xây bằng gạch với hình tượng Phật, hoa sen, cúc, voi, ngựa...',
      imageUrl: '/YenHoa-Trip/images/thap_xop_lot_yen_hoa.jpg',
      highlights: [
        'Di tích 350-400 năm tuổi',
        'Cao 30m với kiến trúc tinh xảo',
        'Phù điêu Phật giáo độc đáo',
        'Đang được trùng tu tôn tạo'
      ]
    },
    {
      title: 'Học Nghề Dệt Thổ Cẩm',
      description: 'Trải nghiệm nghề dệt thổ cẩm truyền thống tại làng nghề được công nhận từ 2017. 100% hộ gia đình biết dệt, sản phẩm nổi tiếng cả nước bạn Lào. Học cách trồng dâu, nuôi tằm, ươm tơ và dệt vải.',
      imageUrl: '/YenHoa-Trip/images/van_hoa_nguoi_thai_ban_yen_hoa.jpg',
      highlights: [
        'Làng nghề được công nhận từ 2017',
        '100% hộ gia đình biết dệt',
        'Trồng dâu, nuôi tằm, ươm tơ',
        'Sản phẩm nổi tiếng Việt-Lào'
      ]
    },
    {
      title: 'Tham Gia Lễ Hội Tết Hoa Quả',
      description: 'Tham gia lễ hội Tết Hoa Quả của đồng bào dân tộc Thái được tổ chức thường niên. Thưởng thức múa hát dân gian, tham gia Câu lạc bộ Văn hóa đồng bào Thái, uống rượu cần theo phong tục.',
      imageUrl: '/YenHoa-Trip/images/van_hoa_nguoi_thai_ban_yen_hoa.jpg',
      highlights: [
        'Lễ hội Tết Hoa Quả thường niên',
        'Câu lạc bộ Văn hóa Thái',
        'Múa hát dân gian truyền thống',
        'Trang phục Thái đặc sắc'
      ]
    },
    {
      title: 'Homestay Với Người Dân Thái',
      description: 'Sống cùng 95 hộ dân người Thái và Khơ Mú tại bản biên giới. Tìm hiểu cuộc sống hàng ngày, phong tục tập quán, cảm nhận sự hiếu khách và sự bình yên của bản làng.',
      imageUrl: '/YenHoa-Trip/images/homestay_ban_yen_hoa.jpg',
      highlights: [
        'Homestay với gia đình người Thái',
        'Bản làng biên giới thanh bình',
        'Tham gia sinh hoạt hàng ngày',
        'Cảm nhận văn hóa Thái chân thực'
      ]
    }
  ]

  return (
    <main className="relative">
      <Navigation />
      <PageHeader
        title="Tour Văn Hóa"
        subtitle="Khám phá nét văn hóa độc đáo của các dân tộc thiểu số tại Bản Yên Hoà"
        imageUrl="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2874"
      />
      <ExperienceContent experiences={experiences} />
      <Footer />
    </main>
  )
}
