import { Navigation } from '@/components/navigation'
import { PageHeader } from '@/components/page-header'
import { Footer } from '@/components/footer'
import { ExperienceContent } from '@/components/experience-content'

export default function AmThucPage() {
  const experiences = [
    {
      title: 'Cơm Lám - Đặc Sản Người Thái',
      description: 'Thưởng thức cơm lám - món ăn truyền thống của người Thái được nấu trong ống tre tươi. Hạt gạo nếp thơm ngon hòa quyện với mùi hương của tre non, tạo nên hương vị độc đáo.',
      imageUrl: '/YenHoa-Trip/images/am_thuc_ban_yen_hoa.jpg',
      highlights: [
        'Cơm nếp nướng trong ống tre',
        'Món ăn truyền thống người Thái',
        'Ăn kèm với thịt nướng, muối vừng',
        'Học cách làm cơm lám'
      ]
    },
    {
      title: 'Cá Sông Nậm Nơn',
      description: 'Thưởng thức cá tươi sống được đánh bắt từ sông Nậm Nơn. Cá được chế biến theo nhiều cách: nướng, làm gỏi, nấu canh chua. Nguồn thủy hải sản cung cấp sinh kế cho người dân.',
      imageUrl: '/YenHoa-Trip/images/am_thuc_ban_yen_hoa.jpg',
      highlights: [
        'Cá tươi sống Nậm Nơn',
        'Chế biến đa dạng: nướng, gỏi, canh',
        'Nguồn sinh kế của người dân',
        'Trải nghiệm đánh bắt cá'
      ]
    },
    {
      title: 'Rượu Cần - Văn Hóa Người Thái',
      description: 'Trải nghiệm văn hóa uống rượu cần độc đáo của người Thái tại Bản Yên Hòa. Rượu được lên men từ gạo nếp, uống bằng ống tre dài trong không khí sum vầy, ấm cúng.',
      imageUrl: '/YenHoa-Trip/images/am_thuc_ban_yen_hoa.jpg',
      highlights: [
        'Rượu lên men từ gạo nếp',
        'Uống bằng ống tre truyền thống',
        'Văn hóa sum họp người Thái',
        'Tham gia lễ hội Tết Hoa Quả'
      ]
    },
    {
      title: 'Rêu Sông và Đặc Sản Địa Phương',
      description: 'Khám phá món rêu sông - đặc sản được vớt từ sông Nậm Nơn. Rêu được chế biến thành nhiều món ngon như rêu xào, rêu nướng. Thưởng thức các món ăn từ thiên nhiên.',
      imageUrl: '/YenHoa-Trip/images/am_thuc_ban_yen_hoa.jpg',
      highlights: [
        'Rêu sông Nậm Nơn',
        'Chế biến đa dạng món ngon',
        'Nguồn thực phẩm tự nhiên',
        'Học cách vớt rêu và chế biến'
      ]
    }
  ]

  return (
    <main className="relative">
      <Navigation />
      <PageHeader
        title="Ẩm Thực Địa Phương"
        subtitle="Khám phá hương vị độc đáo của ẩm thực núi rừng Tây Bắc"
        imageUrl="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2940"
      />
      <ExperienceContent experiences={experiences} />
      <Footer />
    </main>
  )
}
