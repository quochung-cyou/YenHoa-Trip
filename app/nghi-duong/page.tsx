import { Navigation } from '@/components/navigation'
import { PageHeader } from '@/components/page-header'
import { Footer } from '@/components/footer'
import { ExperienceContent } from '@/components/experience-content'

export default function NghiDuongPage() {
  const experiences = [
    {
      title: 'Homestay Bản Yên Hòa',
      description: 'Nghỉ ngơi tại nhà sàn truyền thống của người Thái, tận hưởng không khí trong lành của bản làng biên giới. Cảm nhận sự bình yên và sự hiếu khách của người dân nơi đây.',
      imageUrl: '/YenHoa-Trip/images/homestay_ban_yen_hoa.jpg',
      highlights: [
        'Nhà sàn người Thái truyền thống',
        'Bản làng biên giới thanh bình',
        'Không khí trong lành',
        'Người dân hiếu khách'
      ]
    },
    {
      title: 'Ngắm Cảnh Sông Nậm Nơn',
      description: 'Thư giãn bên dòng sông Nậm Nơn uốn cong, ngắm nhìn những bản làng, nhà sàn ẩn hiện sau vườn cây xanh mướt. Quan sát người dân đánh bắt cá, vớt rêu trên sông.',
      imageUrl: '/YenHoa-Trip/images/yen_hoa_song.jpg',
      highlights: [
        'Dòng sông biên giới thơ mộng',
        'Cảnh quan hai bên bờ',
        'Đời sống người dân',
        'Không gian yên bình'
      ]
    },
    {
      title: 'Tham Quan Tháp Cổ Xốp Lợt',
      description: 'Thăm quan di tích kiến trúc cấp tỉnh 350-400 năm tuổi. Chiêm ngưỡng kiến trúc tinh xảo, phù điêu Phật giáo độc đáo. Nơi tâm linh quan trọng của người dân địa phương.',
      imageUrl: '/YenHoa-Trip/images/thap_co_yen_hoa.jpeg',
      highlights: [
        'Di tích 350-400 năm tuổi',
        'Kiến trúc Phật giáo tinh xảo',
        'Điểm tâm linh linh thiêng',
        'Không gian yên tĩnh'
      ]
    },
    {
      title: 'Nhiếp Ảnh Bản Làng',
      description: 'Chụp ảnh những khoảnh khắc đẹp của bản làng, nhà sàn truyền thống, người dân Thái trong trang phục đặc sắc. Ghi lại vẻ đẹp của sông Nậm Nơn và cảnh quan núi rừng.',
      imageUrl: '/YenHoa-Trip/images/yen_hoa_du_lich.jpg',
      highlights: [
        'Bản làng biên giới đẹp',
        'Nhà sàn truyền thống',
        'Trang phục người Thái',
        'Cảnh quan sông núi'
      ]
    }
  ]

  return (
    <main className="relative">
      <Navigation />
      <PageHeader
        title="Nghỉ Dưỡng Thư Giãn"
        subtitle="Tìm lại sự bình yên và thư giãn giữa thiên nhiên núi rừng"
        imageUrl="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2940"
      />
      <ExperienceContent experiences={experiences} />
      <Footer />
    </main>
  )
}
