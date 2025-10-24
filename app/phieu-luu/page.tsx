import { Navigation } from '@/components/navigation'
import { PageHeader } from '@/components/page-header'
import { Footer } from '@/components/footer'
import { ExperienceContent } from '@/components/experience-content'

export default function PhieuLuuPage() {
  const experiences = [
    {
      title: 'Đi Thuyền Trên Sông Nậm Nơn',
      description: 'Trải nghiệm đi thuyền độc mộc 3.5km từ Mường Xén đến Bản Yên Hòa. Ngắm cảnh hai bên bờ sông với những bản làng, nhà sàn ẩn hiện sau vườn cây xanh mướt, người dân vượt sông, kéo lưới bắt cá.',
      imageUrl: '/YenHoa-Trip/images/du_thuyen_song_nậm nơn_ban_yen_hoa.jpg',
      highlights: [
        'Đi thuyền độc mộc 3.5km',
        'Sông biên giới Việt-Lào',
        'Ngắm bản làng hai bên bờ',
        'Quan sát đời sống người dân'
      ]
    },
    {
      title: 'Chèo Thuyền Kayak & SUP',
      description: 'Trải nghiệm các môn thể thao trên sông Nậm Nơn như chèo thuyền kayak, chèo thuyền SUP. Dòng sông kết nối từ vùng biên giới Việt-Lào với lòng hồ thủy điện Bản Vẽ.',
      imageUrl: '/YenHoa-Trip/images/du_thuyen_song_nậm nơn_ban_yen_hoa.jpg',
      highlights: [
        'Chèo thuyền kayak trên sông',
        'Thể thao SUP paddle',
        'Kết nối Việt-Lào-Bản Vẽ',
        'Hướng dẫn viên chuyên nghiệp'
      ]
    },
    {
      title: 'Trekking Đến Bản Yên Hòa',
      description: 'Đi bộ 50km từ thị trấn Mường Xén đến xã Mỹ Lý, khám phá vùng núi cao biên giới. Đường biên giới giáp Lào dài 43.5km, cảnh quan núi rừng hùng vĩ.',
      imageUrl: '/YenHoa-Trip/images/travel_ban_yen_hoa.jpg',
      highlights: [
        'Trekking 50km vùng biên giới',
        'Đường biên giới 43.5km',
        'Núi rừng hùng vĩ',
        'Khám phá huyện Kỳ Sơn'
      ]
    },
    {
      title: 'Khám Phá Cầu Treo Dân Sinh',
      description: 'Trải nghiệm băng qua cầu treo dân sinh bắc qua sông Nậm Nơn, kết nối các bản làng. Cảm nhận cuộc sống của người dân vùng biên giới và chiêm ngưỡng cảnh quan thiên nhiên.',
      imageUrl: '/YenHoa-Trip/images/cau_treo_dan_sinh_yen_hoa.jpg',
      highlights: [
        'Cầu treo bắc qua sông Nậm Nơn',
        'Kết nối các bản làng',
        'Trải nghiệm độc đáo',
        'Cảnh quan sông núi tuyệt đẹp'
      ]
    }
  ]

  return (
    <main className="relative">
      <Navigation />
      <PageHeader
        title="Phiêu Lưu Mạo Hiểm"
        subtitle="Khám phá thiên nhiên hoang dã và chinh phục những thử thách mới"
        imageUrl="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2940"
      />
      <ExperienceContent experiences={experiences} />
      <Footer />
    </main>
  )
}
