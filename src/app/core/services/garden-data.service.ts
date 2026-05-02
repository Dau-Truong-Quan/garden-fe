import { Injectable, computed, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, of } from 'rxjs';
import {
  Comment,
  GalleryImage,
  JournalEntry,
  Plant,
  Service,
  ShopItem,
} from '../models/plant.model';
import { API_BASE } from './auth.service';

const LIKES_KEY = 'verdant.likes.v1';
const COMMENTS_KEY = 'verdant.comments.v1';
const MY_LIKES_KEY = 'verdant.myLikes.v1';

@Injectable({ providedIn: 'root' })
export class GardenDataService {
  private readonly http = inject(HttpClient);

  // Backend-backed signals. Start empty; updated once HTTP calls resolve.
  // Components reading these signals will re-render automatically.
  private readonly plantsSignal = signal<Plant[]>([]);
  private readonly journalSignal = signal<JournalEntry[]>([]);
  private readonly gallerySignal = signal<GalleryImage[]>([]);
  private readonly servicesSignal = signal<Service[]>([]);

  constructor() {
    this.http.get<Plant[]>(`${API_BASE}/api/plants`)
      .pipe(catchError(() => of([] as Plant[])))
      .subscribe(data => this.plantsSignal.set(data));

    this.http.get<JournalEntry[]>(`${API_BASE}/api/journal`)
      .pipe(catchError(() => of([] as JournalEntry[])))
      .subscribe(data => this.journalSignal.set(data));

    this.http.get<GalleryImage[]>(`${API_BASE}/api/gallery`)
      .pipe(catchError(() => of([] as GalleryImage[])))
      .subscribe(data => this.gallerySignal.set(data));

    this.http.get<Service[]>(`${API_BASE}/api/services`)
      .pipe(catchError(() => of([] as Service[])))
      .subscribe(data => this.servicesSignal.set(data));
  }

  // ShopItem has no backend yet (storefront-service is a planned future microservice).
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

  private likes = signal<Record<string, number>>(this.loadLikes());
  private myLikes = signal<Record<string, true>>(this.loadMyLikes());
  private comments = signal<Record<string, Comment[]>>(this.loadComments());

  getPlants(): Plant[] { return this.plantsSignal(); }
  getPlant(id: string): Plant | undefined { return this.plantsSignal().find(p => p.id === id); }
  getJournal(): JournalEntry[] { return this.journalSignal(); }
  getGallery(): GalleryImage[] { return this.gallerySignal(); }
  getShopItems(): ShopItem[] { return this.shopItems; }
  getServices(): Service[] { return this.servicesSignal(); }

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
      plantCount: this.plantsSignal().length,
      familyCount: new Set(this.plantsSignal().map(p => p.family)).size,
      journalEntries: this.journalSignal().length,
      yearsTended: 8,
      shopItemCount: this.shopItems.filter(i => i.availability !== 'sold-out').length,
      serviceCount: this.servicesSignal().length,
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
