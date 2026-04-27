import { Injectable, computed, signal } from '@angular/core';
import {
  Comment,
  GalleryImage,
  JournalEntry,
  Plant,
  Service,
  ShopItem,
} from '../models/plant.model';

const LIKES_KEY = 'verdant.likes.v1';
const COMMENTS_KEY = 'verdant.comments.v1';
const MY_LIKES_KEY = 'verdant.myLikes.v1';

@Injectable({ providedIn: 'root' })
export class GardenDataService {
  private readonly plants: Plant[] = [
    {
      id: 'p1', commonName: 'Climbing Rose', commonNameVi: 'Hoa hồng leo',
      latinName: 'Rosa "Cécile Brünner"',
      category: 'climber', family: 'Rosaceae',
      light: 'full-sun', water: 'moderate', difficulty: 'moderate',
      bloomSeason: ['late spring', 'summer'],
      height: '3–4 m',
      notes: 'Trained against the south wall. Light pruning in February.',
      notesVi: 'Cho leo dọc bức tường nam. Tỉa nhẹ vào tháng Hai.',
      story: 'Cuttings from grandmother\'s garden, taken in 2019. The first flush each May feels like a letter from her.',
      storyVi: 'Cành giâm từ vườn của bà ngoại, lấy vào năm 2019. Đợt nở đầu tiên mỗi tháng Năm như một lá thư từ bà.',
      plantedOn: '2019-04-12',
      color: '#c4837a', illustration: 'rose',
      tags: ['heritage', 'climber', 'fragrant'],
    },
    {
      id: 'p2', commonName: 'Lavender', commonNameVi: 'Oải hương',
      latinName: 'Lavandula angustifolia "Hidcote"',
      category: 'flowering', family: 'Lamiaceae',
      light: 'full-sun', water: 'low', difficulty: 'easy',
      bloomSeason: ['summer'],
      height: '60 cm',
      notes: 'Hard prune after flowering. Bees love it.',
      notesVi: 'Tỉa mạnh sau khi tàn hoa. Ong rất thích.',
      story: 'A hedge of nine plants flanking the gravel path. Their evening scent in July is the whole point of summer.',
      storyVi: 'Một hàng rào chín cây hai bên lối sỏi. Hương buổi chiều tháng Bảy là cả ý nghĩa của mùa hè.',
      plantedOn: '2020-05-03',
      color: '#7a6b9c', illustration: 'lavender',
      tags: ['drought-tolerant', 'pollinators', 'fragrant'],
    },
    {
      id: 'p3', commonName: 'Japanese Maple', commonNameVi: 'Phong Nhật',
      latinName: 'Acer palmatum "Bloodgood"',
      category: 'tree', family: 'Sapindaceae',
      light: 'partial-shade', water: 'moderate', difficulty: 'moderate',
      height: '4 m',
      notes: 'Sheltered from harsh afternoon sun. Burgundy throughout the season.',
      notesVi: 'Che chắn khỏi nắng gắt buổi chiều. Sắc đỏ tía suốt cả mùa.',
      story: 'Planted to anchor the east corner. Watching it leaf out in April is one of the year\'s best small joys.',
      storyVi: 'Trồng để giữ góc đông. Ngắm nó nảy lá vào tháng Tư là một trong những niềm vui nhỏ đẹp nhất của năm.',
      plantedOn: '2018-03-22',
      color: '#8b3a2f', illustration: 'maple',
      tags: ['specimen', 'autumn-colour', 'shade'],
    },
    {
      id: 'p4', commonName: 'Lemon Thyme', commonNameVi: 'Húng tây chanh',
      latinName: 'Thymus citriodorus',
      category: 'herb', family: 'Lamiaceae',
      light: 'full-sun', water: 'low', difficulty: 'easy',
      height: '15 cm',
      notes: 'Edges the herb spiral. Trim handfuls into roast vegetables.',
      notesVi: 'Viền quanh xoắn ốc thảo mộc. Cắt từng nắm cho rau nướng.',
      story: 'Grown from a single supermarket pot in 2021. Now spreads through the gravel like it owns the place.',
      storyVi: 'Lớn từ một chậu nhỏ mua siêu thị năm 2021. Giờ lan ra khắp lối sỏi như chủ của nó.',
      plantedOn: '2021-06-09',
      color: '#9bb069', illustration: 'thyme',
      tags: ['edible', 'ground-cover', 'culinary'],
    },
    {
      id: 'p5', commonName: 'Heart-leaf Philodendron', commonNameVi: 'Trầu bà lá tim',
      latinName: 'Philodendron hederaceum',
      category: 'foliage', family: 'Araceae',
      light: 'shade', water: 'moderate', difficulty: 'easy',
      height: 'trailing 2 m+',
      heightVi: 'thân leo 2 m+',
      notes: 'Lives indoors near the kitchen window. Trails along the dresser.',
      notesVi: 'Để trong nhà gần cửa sổ bếp. Buông dài theo tủ ngăn.',
      story: 'A cutting from a friend\'s wedding centerpiece, 2022. Its growth marks the months we\'ve been at this address.',
      storyVi: 'Một cành giâm từ bình hoa cưới của người bạn, năm 2022. Sự lớn lên của nó đánh dấu những tháng chúng tôi sống ở địa chỉ này.',
      plantedOn: '2022-09-14',
      color: '#3d6e3a', illustration: 'philo',
      tags: ['indoor', 'low-light', 'trailing'],
    },
    {
      id: 'p6', commonName: 'Foxglove', commonNameVi: 'Mao địa hoàng',
      latinName: 'Digitalis purpurea',
      category: 'flowering', family: 'Plantaginaceae',
      light: 'partial-shade', water: 'moderate', difficulty: 'easy',
      bloomSeason: ['early summer'],
      height: '1.2 m',
      notes: 'Self-seeds reliably along the back border. Toxic to handle without gloves.',
      notesVi: 'Tự gieo hạt đều dọc luống sau. Có độc, hãy dùng găng tay khi cầm.',
      story: 'Started from a packet of mixed seed in 2020 and have been with us ever since, choosing their own spots.',
      storyVi: 'Bắt đầu từ một gói hạt giống pha trộn năm 2020 và ở lại với chúng tôi từ đó, tự chọn chỗ mọc.',
      plantedOn: '2020-04-01',
      color: '#a85d8c', illustration: 'foxglove',
      tags: ['cottage-garden', 'self-seeding', 'pollinators'],
    },
    {
      id: 'p7', commonName: 'Hosta', commonNameVi: 'Hoa Ngọc trâm',
      latinName: 'Hosta "Sum and Substance"',
      category: 'foliage', family: 'Asparagaceae',
      light: 'shade', water: 'high', difficulty: 'easy',
      height: '70 cm',
      notes: 'Slug bait essential in April. Worth the trouble.',
      notesVi: 'Cần đặt mồi ốc sên vào tháng Tư. Bõ công.',
      story: 'Three clumps under the maple. Their unfurling spears are the first sign winter is over.',
      storyVi: 'Ba khóm dưới gốc phong. Những mầm bung là dấu hiệu đầu tiên rằng mùa đông đã qua.',
      plantedOn: '2019-04-30',
      color: '#a8b85a', illustration: 'hosta',
      tags: ['shade', 'foliage-focus'],
    },
    {
      id: 'p8', commonName: 'Tomato "Black Krim"', commonNameVi: 'Cà chua "Black Krim"',
      latinName: 'Solanum lycopersicum',
      category: 'edible', family: 'Solanaceae',
      light: 'full-sun', water: 'high', difficulty: 'moderate',
      height: '1.8 m staked',
      heightVi: '1,8 m có cọc',
      notes: 'Started under glass in March. Three plants in the south bed, mulched with comfrey.',
      notesVi: 'Gieo dưới kính từ tháng Ba. Ba cây ở luống nam, phủ rơm bằng cây liên mộc.',
      story: 'The flavour of August. Eaten warm from the vine over the kitchen sink — a private ritual.',
      storyVi: 'Hương vị của tháng Tám. Ăn ấm ngay tại dây trên bồn rửa bếp — một nghi thức riêng.',
      plantedOn: '2024-05-15',
      color: '#7a3a3a', illustration: 'tomato',
      tags: ['heirloom', 'edible', 'annual'],
    },
    {
      id: 'p9', commonName: 'Echeveria', commonNameVi: 'Sen đá Echeveria',
      latinName: 'Echeveria "Lola"',
      category: 'succulent', family: 'Crassulaceae',
      light: 'full-sun', water: 'low', difficulty: 'easy',
      height: '15 cm',
      notes: 'Lives in a terracotta dish on the kitchen windowsill.',
      notesVi: 'Trồng trong đĩa đất nung trên bệ cửa sổ bếp.',
      story: 'A small thing. Its rosettes catch the morning light just so, and that\'s enough.',
      storyVi: 'Một điều nhỏ bé. Những bông tròn của nó hứng nắng sớm vừa đẹp, và thế là đủ.',
      plantedOn: '2023-08-20',
      color: '#b8a8c8', illustration: 'echeveria',
      tags: ['indoor', 'low-water', 'sculptural'],
    },
  ];

  private readonly journal: JournalEntry[] = [
    {
      id: 'j1', date: '2026-04-18', season: 'spring',
      title: 'The maple unfurls',
      titleVi: 'Cây phong bung lá',
      excerpt: 'Watching the Bloodgood unfold its first leaves felt like watching a slow argument resolve.',
      excerptVi: 'Ngắm cây Bloodgood mở những chiếc lá đầu tiên giống như xem một cuộc tranh luận chậm rãi được hoá giải.',
      body: `Eight years in and the Acer still surprises me. This morning, coffee in hand, I noticed the bud caps had cracked overnight — burgundy fingertips reaching out into a damp grey sky.

The lavender hedge is greening at the base; nothing flowering yet, but the rosemary has been buzzing with bees for a week. I cleared the last of the winter mulch from the rose bed and found a crocus already finished, a private festival I missed.

A reminder, again: the garden does not wait for me to be looking.`,
      bodyVi: `Tám năm rồi mà cây phong vẫn làm tôi ngạc nhiên. Sáng nay, cốc cà phê trên tay, tôi thấy những vảy nụ đã nứt qua đêm — những đầu ngón tay đỏ tía vươn ra giữa bầu trời xám ẩm.

Hàng rào oải hương đã xanh dần ở gốc; chưa có gì nở, nhưng cây hương thảo đã rộn tiếng ong cả tuần nay. Tôi dọn nốt lớp phủ rơm mùa đông khỏi luống hồng và thấy một bông nghệ tây đã tàn rồi, một lễ hội riêng tôi đã bỏ lỡ.

Lại một lời nhắc nữa: khu vườn không đợi tôi nhìn ngắm nó.`,
      weather: '11°C, overcast, light rain by afternoon',
      weatherVi: '11°C, âm u, mưa nhẹ về chiều',
      mood: 'patient',
      readMinutes: 3,
    },
    {
      id: 'j2', date: '2026-03-22', season: 'spring',
      title: 'Sowing under glass',
      titleVi: 'Gieo hạt dưới kính',
      excerpt: 'Tomatoes, sweet peas, cosmos. Three trays on the kitchen windowsill, hoping for warmth.',
      excerptVi: 'Cà chua, đậu hoa, cúc vạn thọ. Ba khay trên bệ cửa sổ bếp, hy vọng có hơi ấm.',
      body: `The seed catalogues did their work in February — every year I order more than I can possibly grow. This week the tomatoes went in: Black Krim again, of course, plus a green-shouldered variety I haven\'t tried.

The kitchen smells like compost and is faintly lit by a borrowed grow lamp. It is, in the best sense, a chaotic time of year.`,
      bodyVi: `Các catalô hạt giống đã làm xong việc của chúng vào tháng Hai — mỗi năm tôi đặt nhiều hơn mức có thể trồng. Tuần này tôi đã gieo cà chua: Black Krim như mọi khi, cộng thêm một giống vai xanh tôi chưa thử.

Căn bếp thoảng mùi phân ủ và được thắp sáng nhẹ bởi chiếc đèn trồng cây mượn được. Đây, theo nghĩa đẹp nhất, là một khoảng thời gian hỗn loạn của năm.`,
      weather: '6°C, bright',
      weatherVi: '6°C, nắng trong',
      mood: 'hopeful',
      readMinutes: 2,
    },
    {
      id: 'j3', date: '2025-10-04', season: 'autumn',
      title: 'The garden goes quiet',
      titleVi: 'Khu vườn lặng dần',
      excerpt: 'Cutting back the dahlias and letting the seedheads stand. Already thinking of next year.',
      excerptVi: 'Cắt thược dược và để những đầu hạt đứng yên. Đã nghĩ đến năm sau.',
      body: `October is the month of editing. I cut the dahlias hard, lifted the tubers, and labelled them with a marker that has, by now, written hundreds of names.

The grasses are at their best in the low slanting light of late afternoon, and the rugosa hips are properly red. I left the teasels for the goldfinches.`,
      bodyVi: `Tháng Mười là tháng biên tập. Tôi cắt thược dược thật mạnh, đào củ, và dán nhãn bằng cây bút marker đến giờ đã viết hàng trăm cái tên.

Những bụi cỏ đẹp nhất trong ánh chiều xiên thấp cuối ngày, và quả hồng Rugosa đã đỏ đúng độ. Tôi để lại những bụi gai tế cho lũ chim sẻ vàng.`,
      weather: '14°C, golden',
      weatherVi: '14°C, vàng óng',
      mood: 'reflective',
      readMinutes: 4,
    },
    {
      id: 'j4', date: '2025-07-12', season: 'summer',
      title: 'Peak rose, peak everything',
      titleVi: 'Đỉnh hoa hồng, đỉnh tất cả',
      excerpt: 'The Cécile Brünner is a cloud against the south wall and the bees do not stop.',
      excerptVi: 'Cây Cécile Brünner như một đám mây bên tường nam và lũ ong không ngừng nghỉ.',
      body: `If you stand by the back door at dusk in mid-July, the air is thick with rose and lavender and the small papery sound of bees finishing their work.

Watered everything deeply at 9pm. The clay holds it well; I water less here than anywhere I have lived.`,
      bodyVi: `Nếu bạn đứng bên cửa sau lúc chạng vạng giữa tháng Bảy, không khí đặc mùi hồng và oải hương cùng tiếng giấy nhỏ của ong đang hoàn thành công việc.

Tưới đẫm mọi thứ lúc 9 giờ tối. Đất sét giữ nước tốt; ở đây tôi tưới ít hơn bất cứ nơi nào tôi từng sống.`,
      weather: '26°C, still',
      weatherVi: '26°C, lặng gió',
      mood: 'grateful',
      readMinutes: 3,
    },
  ];

  private readonly gallery: GalleryImage[] = [
    { id: 'g1', caption: 'The rose against the south wall, June',          captionVi: 'Hoa hồng tựa tường nam, tháng Sáu',     season: 'summer', year: 2025, ratio: 'portrait',  palette: ['#c4837a', '#5d3a4d'], illustration: 'rose-wall' },
    { id: 'g2', caption: 'Path through the lavender, evening',            captionVi: 'Lối đi qua oải hương, buổi tối',         season: 'summer', year: 2025, ratio: 'landscape', palette: ['#7a6b9c', '#2d4a32'], illustration: 'lavender-path' },
    { id: 'g3', caption: 'Maple in October light',                         captionVi: 'Cây phong dưới ánh tháng Mười',           season: 'autumn', year: 2024, ratio: 'square',    palette: ['#b8593a', '#3d2f24'], illustration: 'maple-leaf' },
    { id: 'g4', caption: 'Tomatoes ripening on the kitchen sill',          captionVi: 'Cà chua chín trên bệ cửa sổ bếp',         season: 'summer', year: 2025, ratio: 'landscape', palette: ['#c89b3a', '#7a3a3a'], illustration: 'tomato-still' },
    { id: 'g5', caption: 'Hosta unfurling in April',                       captionVi: 'Cây ngọc trâm bung lá tháng Tư',          season: 'spring', year: 2025, ratio: 'portrait',  palette: ['#a8b85a', '#2d4a32'], illustration: 'hosta-unfurl' },
    { id: 'g6', caption: 'Frost on the seedheads, December',               captionVi: 'Sương giá trên đầu hạt, tháng Chạp',      season: 'winter', year: 2024, ratio: 'landscape', palette: ['#d9cdb1', '#4a6b4f'], illustration: 'frost' },
    { id: 'g7', caption: 'Foxgloves at the back border',                   captionVi: 'Mao địa hoàng ở luống sau',               season: 'summer', year: 2025, ratio: 'portrait',  palette: ['#a85d8c', '#3d6e3a'], illustration: 'foxglove-tall' },
    { id: 'g8', caption: 'The herb spiral, midsummer',                     captionVi: 'Xoắn ốc thảo mộc, giữa hè',               season: 'summer', year: 2024, ratio: 'square',    palette: ['#9bb069', '#6b5544'], illustration: 'herb-spiral' },
    { id: 'g9', caption: 'First snow on the maple',                        captionVi: 'Tuyết đầu trên cây phong',                season: 'winter', year: 2024, ratio: 'landscape', palette: ['#faf6ec', '#1a2e1f'], illustration: 'snow-maple' },
  ];

  private readonly shopItems: ShopItem[] = [
    {
      id: 's1', postedOn: '2026-04-27',
      title: 'Strawberries, picked this morning',
      titleVi: 'Dâu tây, hái sáng nay',
      category: 'fruit', availability: 'available',
      unit: 'punnet (250 g)', unitVi: 'hộp (250 g)',
      price: 4, currency: '£',
      description: 'Small, fragrant, properly red all the way through. The first real punnets of the year, picked at 7am while the dew was still on them.',
      descriptionVi: 'Nhỏ, thơm, đỏ thấu đến lõi. Những hộp đầu tiên đúng chất của năm, hái lúc 7 giờ sáng khi sương còn đọng.',
      illustration: 'rose', color: '#c4837a',
      tags: ['just-picked', 'organic', 'spray-free'],
    },
    {
      id: 's2', postedOn: '2026-04-27',
      title: 'Rhubarb bunches',
      titleVi: 'Bó cây đại hoàng',
      category: 'fruit', availability: 'limited',
      unit: 'bunch (~600 g)', unitVi: 'bó (~600 g)',
      price: 3, currency: '£',
      description: 'Forced rhubarb from under the terracotta cloche — pink, tender, almost no string. Stewed with a little ginger, it is the taste of April.',
      descriptionVi: 'Đại hoàng ép trồng dưới chuông đất nung — hồng, mềm, gần như không xơ. Hầm với chút gừng, đó là hương vị của tháng Tư.',
      illustration: 'foxglove', color: '#a85d8c',
      tags: ['just-picked', 'forced', 'tender'],
    },
    {
      id: 's3', postedOn: '2026-04-26',
      title: 'Cut-and-come salad bag',
      titleVi: 'Túi salad rau cắt liền',
      category: 'vegetable', availability: 'available',
      unit: 'paper bag (~120 g)', unitVi: 'túi giấy (~120 g)',
      price: 3.5, currency: '£',
      description: 'A handful of mixed leaves: oakleaf, mizuna, lambs lettuce, a few mustard tips for bite. Cut to order — keeps three days in the fridge.',
      descriptionVi: 'Một nắm các loại lá pha trộn: xà lách lá sồi, mizuna, xà lách lambs, vài đọt cải bẹ cho hơi cay. Cắt theo đơn — để được ba ngày trong tủ lạnh.',
      illustration: 'hosta', color: '#a8b85a',
      tags: ['cut-to-order', 'spray-free', 'mixed'],
    },
    {
      id: 's4', postedOn: '2026-04-26',
      title: 'Lemon thyme, big bunch',
      titleVi: 'Húng tây chanh, bó lớn',
      category: 'herb', availability: 'available',
      unit: 'bunch (~40 g)', unitVi: 'bó (~40 g)',
      price: 2, currency: '£',
      description: 'Cut from the herb spiral. Wonderful with roast new potatoes, or with butter on a piece of fish.',
      descriptionVi: 'Cắt từ luống xoắn ốc thảo mộc. Tuyệt với khoai tây non nướng, hoặc với bơ trên một miếng cá.',
      illustration: 'thyme', color: '#9bb069',
      tags: ['culinary', 'fragrant'],
    },
    {
      id: 's5', postedOn: '2026-04-25',
      title: 'Lavender & honey jam',
      titleVi: 'Mứt oải hương & mật ong',
      category: 'preserve', availability: 'limited',
      unit: 'jar (220 g)', unitVi: 'lọ (220 g)',
      price: 6, currency: '£',
      description: 'Last summer\'s lavender harvest, set with local honey and a little lemon. Good on warm scones; better on a thick slice of sourdough with butter.',
      descriptionVi: 'Vụ oải hương hè trước, sên cùng mật ong địa phương và chút chanh. Ngon trên bánh scone ấm; tuyệt hơn trên lát bánh men chua dày phết bơ.',
      illustration: 'lavender', color: '#7a6b9c',
      tags: ['homemade', 'small-batch', 'gift'],
    },
    {
      id: 's6', postedOn: '2026-04-25',
      title: 'Sweet pea posy',
      titleVi: 'Bó hoa đậu thơm',
      category: 'cut-flower', availability: 'available',
      unit: 'posy (~30 stems)', unitVi: 'bó (~30 cành)',
      price: 8, currency: '£',
      description: 'The first proper sweet peas of the season — heritage mix, every colour from cream to almost-black. Wrapped in brown paper, tied with garden twine.',
      descriptionVi: 'Những bông đậu thơm đầu mùa đúng chất — pha trộn giống cũ, đủ sắc từ kem đến gần như đen. Gói giấy nâu, buộc dây vườn.',
      illustration: 'foxglove', color: '#5d3a4d',
      tags: ['seasonal', 'fragrant', 'gift'],
    },
    {
      id: 's7', postedOn: '2026-04-24',
      title: 'Tomato seedlings, Black Krim',
      titleVi: 'Cây con cà chua Black Krim',
      category: 'seedling', availability: 'limited',
      unit: '9 cm pot', unitVi: 'chậu 9 cm',
      price: 3.5, currency: '£',
      description: 'Strong, hardened-off seedlings from this year\'s sowing. Plant out after the last frost — south-facing, plenty of compost, and stake them early.',
      descriptionVi: 'Cây con khoẻ, đã làm cứng từ vụ gieo năm nay. Trồng ra sau đợt sương cuối — hướng nam, nhiều phân hữu cơ, và cắm cọc sớm.',
      illustration: 'tomato', color: '#7a3a3a',
      tags: ['heirloom', 'grow-your-own'],
    },
    {
      id: 's8', postedOn: '2026-04-22',
      title: 'Tomato chutney, last of last year',
      titleVi: 'Tương cà chua, mẻ cuối năm ngoái',
      category: 'preserve', availability: 'sold-out',
      unit: 'jar (300 g)', unitVi: 'lọ (300 g)',
      price: 5, currency: '£',
      description: 'Made from August\'s tomato glut with onions, cider vinegar, and a little chilli. The last six jars went on Tuesday — back in autumn.',
      descriptionVi: 'Làm từ lứa cà chua dồi dào tháng Tám với hành, giấm táo và chút ớt. Sáu lọ cuối đã hết hôm thứ Ba — sẽ có lại vào thu.',
      illustration: 'tomato', color: '#b8593a',
      tags: ['homemade', 'seasonal'],
    },
  ];

  private readonly services: Service[] = [
    {
      id: 'sv1',
      title: 'A vegetarian supper at your table',
      titleVi: 'Bữa tối chay tại bàn nhà bạn',
      category: 'cooking',
      tagline: 'Three courses, mostly from this garden, cooked in your kitchen.',
      taglineVi: 'Ba món, phần lớn từ khu vườn này, nấu ngay trong bếp nhà bạn.',
      description: 'I bring the garden with me — whatever is in season that week — and cook a slow, vegetable-led supper for you and your people. A grain or pulse, a roasted thing, a green thing, a small sweet at the end. Plates left clean, kitchen left clean.',
      descriptionVi: 'Tôi mang khu vườn theo — bất cứ gì đang vào mùa tuần đó — và nấu một bữa tối chậm rãi, lấy rau làm chính cho bạn và người thân. Một món ngũ cốc hoặc đậu, một món nướng, một món xanh, một món ngọt nhỏ cuối bữa. Đĩa sạch, bếp sạch.',
      priceFrom: 95, currency: '£',
      duration: 'approx. 4 hours',
      durationVi: 'khoảng 4 giờ',
      serves: '2–8 guests',
      servesVi: '2–8 khách',
      illustration: 'thyme', color: '#9bb069',
      highlights: [
        'Menu agreed in advance, written by hand',
        'Produce from this garden where the season allows',
        'Vegetarian by default; vegan and gluten-free easy',
        'I shop, cook, serve, and wash up',
      ],
      highlightsVi: [
        'Thực đơn thống nhất trước, viết tay',
        'Nguyên liệu từ khu vườn khi mùa cho phép',
        'Mặc định là chay; thuần chay và không gluten dễ làm',
        'Tôi đi chợ, nấu, dọn bàn, và rửa bát',
      ],
    },
    {
      id: 'sv2',
      title: 'A Sunday lunch, brought to you',
      titleVi: 'Bữa trưa Chủ Nhật, mang đến tận nhà',
      category: 'delivery',
      tagline: 'A whole vegetarian Sunday, in baskets, ready to warm and serve.',
      taglineVi: 'Cả bữa Chủ Nhật chay, đóng giỏ, sẵn sàng hâm và dọn ra.',
      description: 'For Sundays you\'d like to keep simple: a proper roast in the vegetarian key — a stuffed squash or a celeriac wellington — with all the sides, gravy, a salad, and a pudding. Delivered cold, in tins and kilner jars, with a small card telling you exactly what to do.',
      descriptionVi: 'Cho những Chủ Nhật bạn muốn đơn giản: một món nướng đúng nghĩa theo phong cách chay — bí nhồi hoặc bánh celeriac wellington — kèm đủ món phụ, nước sốt, salad và món tráng miệng. Giao lạnh, trong hộp thiếc và lọ kilner, với một tấm thiệp nhỏ chỉ rõ cách làm.',
      priceFrom: 18, currency: '£',
      duration: 'delivered Saturday afternoon',
      durationVi: 'giao chiều thứ Bảy',
      serves: 'per person · min. 4',
      servesVi: 'mỗi người · tối thiểu 4',
      illustration: 'tomato', color: '#b8593a',
      highlights: [
        'Centrepiece + 4 sides + pudding',
        'Heating instructions on a hand-written card',
        'All containers returnable',
        'Within 8 miles of the garden',
      ],
      highlightsVi: [
        'Món chính + 4 món phụ + món tráng miệng',
        'Hướng dẫn hâm ghi tay trên thiệp',
        'Mọi hộp đều trả lại được',
        'Trong vòng 13 km quanh khu vườn',
      ],
    },
    {
      id: 'sv3',
      title: 'Today\'s harvest box',
      titleVi: 'Giỏ rau quả hôm nay',
      category: 'delivery',
      tagline: 'A weekly box of whatever the garden has given up that morning.',
      taglineVi: 'Một giỏ hàng tuần, gồm bất cứ gì khu vườn cho sáng hôm đó.',
      description: 'Each Saturday morning I pack a box of what the garden has — fruit, veg, leaves, herbs, a few flowers, sometimes a jar of something. No two boxes are alike. Subscribe and one will appear at your door, or come and collect from the gate.',
      descriptionVi: 'Sáng thứ Bảy nào tôi cũng đóng một giỏ những gì khu vườn có — trái, rau, lá, thảo mộc, vài nhành hoa, đôi khi một lọ gì đó. Không giỏ nào giống giỏ nào. Đăng ký và một giỏ sẽ xuất hiện trước cửa nhà bạn, hoặc ghé cổng nhận.',
      priceFrom: 22, currency: '£',
      duration: 'weekly',
      durationVi: 'hàng tuần',
      serves: 'feeds 2 well',
      servesVi: 'đủ cho 2 người ăn thoải mái',
      illustration: 'hosta', color: '#a8b85a',
      highlights: [
        'Picked the morning of delivery',
        'Eight-ish items, varies with the season',
        'Pause any week, no contract',
        'Recipe card in every box',
      ],
      highlightsVi: [
        'Hái sáng cùng ngày giao',
        'Khoảng tám món, thay đổi theo mùa',
        'Tạm ngưng tuần nào cũng được, không hợp đồng',
        'Mỗi giỏ có thiệp công thức nấu',
      ],
    },
    {
      id: 'sv4',
      title: 'A morning in the kitchen',
      titleVi: 'Một buổi sáng trong bếp',
      category: 'workshop',
      tagline: 'Small, hands-on cooking sessions in the garden kitchen.',
      taglineVi: 'Lớp nấu ăn nhỏ, tự tay làm trong bếp vườn.',
      description: 'Three or four people around the kitchen table, learning one thing properly: a sourdough rhythm, jam-making, fresh pasta from scratch, or a season\'s worth of preserving. We start with coffee and end with lunch, eaten together.',
      descriptionVi: 'Ba hoặc bốn người quanh bàn bếp, học một thứ cho ra đầu ra đũa: nhịp men chua, làm mứt, mì pasta tươi từ đầu, hoặc cả một mùa làm đồ ngâm. Bắt đầu bằng cà phê và kết thúc bằng bữa trưa, cùng ăn.',
      priceFrom: 65, currency: '£',
      duration: '3 hours',
      durationVi: '3 giờ',
      serves: 'up to 4 people',
      servesVi: 'tối đa 4 người',
      illustration: 'lavender', color: '#7a6b9c',
      highlights: [
        'Topic agreed when you book',
        'All ingredients and aprons provided',
        'You take home what you\'ve made',
        'Lunch and tea included',
      ],
      highlightsVi: [
        'Chủ đề thống nhất khi đặt lớp',
        'Có sẵn nguyên liệu và tạp dề',
        'Mang về nhà những gì bạn đã làm',
        'Bữa trưa và trà bao gồm',
      ],
    },
    {
      id: 'sv5',
      title: 'A garden, planned with you',
      titleVi: 'Một khu vườn, lên kế hoạch cùng bạn',
      category: 'consulting',
      tagline: 'A morning in your garden, talking through what could grow there.',
      taglineVi: 'Một buổi sáng tại vườn nhà bạn, cùng bàn xem có thể trồng gì.',
      description: 'I come and walk your garden with you, mug in hand, and we talk about what you want from it — what to keep, what to move, what to plant, what to let be. You leave with a hand-drawn plan and a season-by-season list of things to do.',
      descriptionVi: 'Tôi đến và đi quanh khu vườn cùng bạn, cốc trà trên tay, và mình nói về điều bạn muốn — giữ gì, dời gì, trồng gì, để gì yên. Bạn nhận được một bản vẽ tay và một danh sách việc cần làm theo từng mùa.',
      priceFrom: 120, currency: '£',
      duration: '2–3 hours + written plan',
      durationVi: '2–3 giờ + bản kế hoạch',
      illustration: 'maple', color: '#8b3a2f',
      highlights: [
        'On-site walk-through and conversation',
        'Hand-drawn plan, posted within a week',
        'Plant list with sources and quantities',
        'A follow-up call a month later',
      ],
      highlightsVi: [
        'Đi xem tận nơi và trò chuyện',
        'Bản vẽ tay, gửi trong vòng một tuần',
        'Danh sách cây kèm nguồn và số lượng',
        'Một cuộc gọi theo dõi sau một tháng',
      ],
    },
  ];

  private likes = signal<Record<string, number>>(this.loadLikes());
  private myLikes = signal<Record<string, true>>(this.loadMyLikes());
  private comments = signal<Record<string, Comment[]>>(this.loadComments());

  getPlants(): Plant[] { return this.plants; }
  getPlant(id: string): Plant | undefined { return this.plants.find(p => p.id === id); }
  getJournal(): JournalEntry[] { return this.journal; }
  getGallery(): GalleryImage[] { return this.gallery; }

  getShopItems(): ShopItem[] { return this.shopItems; }
  getServices(): Service[] { return this.services; }

  todaysShopItems = computed(() => {
    const today = this.shopItems[0]?.postedOn;
    if (!today) return [] as ShopItem[];
    return this.shopItems.filter(i => i.postedOn === today);
  });

  likeCount(targetId: string): number {
    return this.likes()[targetId] ?? 0;
  }

  hasLiked(targetId: string): boolean {
    return Boolean(this.myLikes()[targetId]);
  }

  toggleLike(targetId: string): void {
    const liked = this.hasLiked(targetId);
    this.likes.update(map => {
      const next = { ...map };
      const current = next[targetId] ?? 0;
      next[targetId] = Math.max(0, current + (liked ? -1 : 1));
      return next;
    });
    this.myLikes.update(map => {
      const next = { ...map };
      if (liked) delete next[targetId];
      else next[targetId] = true;
      return next;
    });
    this.persistLikes();
  }

  getComments(targetId: string): Comment[] {
    return this.comments()[targetId] ?? [];
  }

  commentCount(targetId: string): number {
    return this.getComments(targetId).length;
  }

  addComment(targetId: string, author: string, body: string): Comment {
    const comment: Comment = {
      id: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      targetId,
      author: author.trim() || 'A passing gardener',
      body: body.trim(),
      postedAt: new Date().toISOString(),
    };
    this.comments.update(map => {
      const next = { ...map };
      next[targetId] = [...(next[targetId] ?? []), comment];
      return next;
    });
    this.persistComments();
    return comment;
  }

  getStats() {
    return {
      plantCount: this.plants.length,
      familyCount: new Set(this.plants.map(p => p.family)).size,
      journalEntries: this.journal.length,
      yearsTended: 8,
      shopItemCount: this.shopItems.filter(i => i.availability !== 'sold-out').length,
      serviceCount: this.services.length,
    };
  }

  private loadLikes(): Record<string, number> {
    if (typeof localStorage === 'undefined') return this.seedLikes();
    try {
      const raw = localStorage.getItem(LIKES_KEY);
      if (raw) return JSON.parse(raw) as Record<string, number>;
    } catch {}
    const seed = this.seedLikes();
    try { localStorage.setItem(LIKES_KEY, JSON.stringify(seed)); } catch {}
    return seed;
  }

  private loadMyLikes(): Record<string, true> {
    if (typeof localStorage === 'undefined') return {};
    try {
      const raw = localStorage.getItem(MY_LIKES_KEY);
      if (raw) return JSON.parse(raw) as Record<string, true>;
    } catch {}
    return {};
  }

  private loadComments(): Record<string, Comment[]> {
    if (typeof localStorage === 'undefined') return this.seedComments();
    try {
      const raw = localStorage.getItem(COMMENTS_KEY);
      if (raw) return JSON.parse(raw) as Record<string, Comment[]>;
    } catch {}
    const seed = this.seedComments();
    try { localStorage.setItem(COMMENTS_KEY, JSON.stringify(seed)); } catch {}
    return seed;
  }

  private persistLikes(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(LIKES_KEY, JSON.stringify(this.likes()));
      localStorage.setItem(MY_LIKES_KEY, JSON.stringify(this.myLikes()));
    } catch {}
  }

  private persistComments(): void {
    if (typeof localStorage === 'undefined') return;
    try { localStorage.setItem(COMMENTS_KEY, JSON.stringify(this.comments())); } catch {}
  }

  private seedLikes(): Record<string, number> {
    return {
      j1: 14, j2: 9, j3: 21, j4: 33,
      s1: 7, s2: 4, s5: 11, s6: 6,
      sv1: 18, sv3: 9,
    };
  }

  private seedComments(): Record<string, Comment[]> {
    return {
      j1: [
        { id: 'cs1', targetId: 'j1', author: 'Margaret from down the lane',
          body: 'My maple cracked its buds yesterday too. Spring is properly here.',
          postedAt: '2026-04-19T08:42:00Z' },
        { id: 'cs2', targetId: 'j1', author: 'Tom',
          body: 'Beautiful piece. Reminded me to go and look at my own garden instead of my phone.',
          postedAt: '2026-04-20T19:10:00Z' },
      ],
      s1: [
        { id: 'cs3', targetId: 's1', author: 'Anna',
          body: 'Picking up two punnets at lunchtime — last week\'s were the best I have ever eaten!',
          postedAt: '2026-04-27T09:05:00Z' },
      ],
      sv1: [
        { id: 'cs4', targetId: 'sv1', author: 'The Walker family',
          body: 'Hosted our anniversary supper. Everyone is still talking about the celeriac.',
          postedAt: '2026-03-12T21:48:00Z' },
      ],
    };
  }
}
