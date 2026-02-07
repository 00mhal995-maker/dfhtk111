import { Category, MenuItem, Review } from './types';

export const CAFE_NAME = "Fakieh Coffee";
export const CAFE_ARABIC_NAME = "فقيه كوفي";
export const CAFE_LOCATION_LINK = "https://maps.app.goo.gl/mosMytBzG9XGPsZC9";
export const CAFE_PHONE = "966500000000";

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'الكل' },
  { id: 'hot_coffee', name: 'القهوة الساخنة' },
  { id: 'iced_coffee', name: 'القهوة الباردة' },
  { id: 'specialty_coffee', name: 'القهوة المختصة' },
  { id: 'tea', name: 'الشاي' },
  { id: 'cold_drinks', name: 'المشروبات الباردة' },
  { id: 'hot_drinks_other', name: 'مشروبات ساخنة أخرى' },
  { id: 'dessert', name: 'الحلويات' },
  { id: 'bakery', name: 'المخبوزات' },
];

// Helper to add defaults
const d = (item: any): MenuItem => ({ ...item, available: true });

export const MENU_ITEMS: MenuItem[] = [
  // Hot Coffee
  d({ id: 'hc1', name: 'إسبريسو', description: 'شوت قهوة مركز وغني', price: '10 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hc2', name: 'دبل إسبريسو', description: 'جرعة مزدوجة من القهوة المركزة', price: '14 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hc3', name: 'أمريكانو', description: 'إسبريسو مخفف بالماء الساخن', price: '14 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hc4', name: 'كافيه لاتيه', description: 'إسبريسو مع حليب مبخر ورغوة خفيفة', price: '18 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1570968992193-6e5c922e4993?auto=format&fit=crop&q=80&w=600', popular: true }),
  d({ id: 'hc5', name: 'كابتشينو', description: 'توازن مثالي بين الاسبريسو والحليب والرغوة الكثيفة', price: '18 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hc6', name: 'فلات وايت', description: 'إسبريسو مركز مع طبقة رقيقة من الحليب المبخر', price: '19 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hc7', name: 'كورتادو', description: 'كمية متساوية من الإسبريسو والحليب المبخر', price: '17 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hc8', name: 'موكا', description: 'إسبريسو مع الحليب والشوكولاتة', price: '20 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hc9', name: 'وايت موكا', description: 'إسبريسو مع الحليب والشوكولاتة البيضاء', price: '20 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1585494156145-1c60a4fe952b?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hc10', name: 'كراميل ماكياتو', description: 'إسبريسو مع الحليب ونكهة الكراميل', price: '21 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1485808191679-5f8c7c860695?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hc11', name: 'فانيلا لاتيه', description: 'لاتيه كلاسيكي مع نكهة الفانيلا', price: '21 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1570968992193-6e5c922e4993?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hc12', name: 'هازلنت لاتيه', description: 'لاتيه كلاسيكي مع نكهة البندق', price: '21 ريال', category: 'hot_coffee', image: 'https://images.unsplash.com/photo-1570968992193-6e5c922e4993?auto=format&fit=crop&q=80&w=600' }),

  // Iced Coffee
  d({ id: 'ic1', name: 'آيس أمريكانو', description: 'إسبريسو مع ماء وثلج', price: '15 ريال', category: 'iced_coffee', image: 'https://images.unsplash.com/photo-1517959105821-eaf259504a55?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ic2', name: 'آيس لاتيه', description: 'إسبريسو وحليب بارد مع ثلج', price: '19 ريال', category: 'iced_coffee', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5c73312?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ic3', name: 'آيس فانيلا لاتيه', description: 'لاتيه بارد بنكهة الفانيلا', price: '22 ريال', category: 'iced_coffee', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5c73312?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ic4', name: 'آيس كراميل لاتيه', description: 'لاتيه بارد بصوص الكراميل', price: '22 ريال', category: 'iced_coffee', image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ic5', name: 'آيس موكا', description: 'مزيج بارد من القهوة والشوكولاتة', price: '23 ريال', category: 'iced_coffee', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ic6', name: 'آيس وايت موكا', description: 'موكا باردة بالشوكولاتة البيضاء', price: '23 ريال', category: 'iced_coffee', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ic7', name: 'آيس سبانيش لاتيه', description: 'المشروب المفضل، حليب مكثف وقهوة باردة', price: '24 ريال', category: 'iced_coffee', image: 'https://images.unsplash.com/photo-1625242661157-e7e8d29f074d?auto=format&fit=crop&q=80&w=600', popular: true }),
  d({ id: 'ic8', name: 'آيس فلات وايت', description: 'نسخة باردة من الفلات وايت الكلاسيكي', price: '21 ريال', category: 'iced_coffee', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5c73312?auto=format&fit=crop&q=80&w=600' }),

  // Specialty Coffee
  d({ id: 'sc1', name: 'V60', description: 'قهوة مقطرة يدوياً (ساخن)', price: '22 ريال', category: 'specialty_coffee', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'sc2', name: 'V60 آيس', description: 'قهوة مقطرة يدوياً على الثلج', price: '24 ريال', category: 'specialty_coffee', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'sc3', name: 'كيمكس', description: 'قهوة مقطرة بوعاء كيمكس الزجاجي', price: '25 ريال', category: 'specialty_coffee', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'sc4', name: 'كولد برو', description: 'قهوة منقعة بالماء البارد لمدة طويلة', price: '24 ريال', category: 'specialty_coffee', image: 'https://images.unsplash.com/photo-1461023058943-716d192f2279?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'sc5', name: 'كولد برو بالحليب', description: 'كولد برو مضاف إليه الحليب', price: '26 ريال', category: 'specialty_coffee', image: 'https://images.unsplash.com/photo-1461023058943-716d192f2279?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'sc6', name: 'قهوة اليوم', description: 'قهوة سوداء طازجة التحضير', price: '20 ريال', category: 'specialty_coffee', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600' }),

  // Tea
  d({ id: 'tea1', name: 'شاي أحمر', description: 'شاي أسود كلاسيكي', price: '10 ريال', category: 'tea', image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'tea2', name: 'شاي أخضر', description: 'شاي أخضر صحي', price: '10 ريال', category: 'tea', image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'tea3', name: 'شاي مغربي', description: 'شاي أخضر بالنعناع', price: '14 ريال', category: 'tea', image: 'https://images.unsplash.com/photo-1587593810167-a6492031e5fd?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'tea4', name: 'شاي كرك', description: 'شاي بالحليب والهيل والبهارات', price: '15 ريال', category: 'tea', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'tea5', name: 'شاي أعشاب', description: 'مزيج من الأعشاب الطبيعية', price: '12 ريال', category: 'tea', image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'tea6', name: 'شاي زنجبيل', description: 'شاي ساخن بالزنجبيل الطازج', price: '12 ريال', category: 'tea', image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'tea7', name: 'شاي ليمون بالعسل', description: 'مشروب دافئ ومهدئ', price: '14 ريال', category: 'tea', image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=600' }),

  // Cold Drinks
  d({ id: 'cd1', name: 'موهيتو كلاسيك', description: 'ليمون ونعناع وصودا', price: '18 ريال', category: 'cold_drinks', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'cd2', name: 'موهيتو توت', description: 'نكهة التوت المنعشة مع الصودا', price: '20 ريال', category: 'cold_drinks', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'cd3', name: 'موهيتو ليمون ونعناع', description: 'مزيج منعش من الليمون والنعناع', price: '18 ريال', category: 'cold_drinks', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'cd4', name: 'آيس تي ليمون', description: 'شاي مثلج بنكهة الليمون', price: '15 ريال', category: 'cold_drinks', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'cd5', name: 'آيس تي خوخ', description: 'شاي مثلج بنكهة الخوخ', price: '16 ريال', category: 'cold_drinks', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'cd6', name: 'آيس شوكولاتة', description: 'مشروب الشوكولاتة البارد', price: '20 ريال', category: 'cold_drinks', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'cd7', name: 'ميلك شيك فانيلا', description: 'ميلك شيك كلاسيكي غني', price: '22 ريال', category: 'cold_drinks', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'cd8', name: 'ميلك شيك شوكولاتة', description: 'لعشاق الشوكولاتة', price: '22 ريال', category: 'cold_drinks', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'cd9', name: 'ميلك شيك فراولة', description: 'ميلك شيك بنكهة الفراولة الطبيعية', price: '22 ريال', category: 'cold_drinks', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600' }),

  // Hot Drinks (Other)
  d({ id: 'hd1', name: 'هوت شوكليت', description: 'شوكولاتة ساخنة غنية', price: '18 ريال', category: 'hot_drinks_other', image: 'https://images.unsplash.com/photo-1542488246-ad86db6346b6?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hd2', name: 'هوت شوكليت مع مارشميلو', description: 'مع قطع المارشميلو اللذيذة', price: '20 ريال', category: 'hot_drinks_other', image: 'https://images.unsplash.com/photo-1542488246-ad86db6346b6?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hd3', name: 'سبانيش شوكليت', description: 'شوكولاتة ساخنة على الطريقة الإسبانية', price: '22 ريال', category: 'hot_drinks_other', image: 'https://images.unsplash.com/photo-1542488246-ad86db6346b6?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'hd4', name: 'شوكولاتة بيضاء ساخنة', description: 'مشروب دافئ بالشوكولاتة البيضاء', price: '20 ريال', category: 'hot_drinks_other', image: 'https://images.unsplash.com/photo-1542488246-ad86db6346b6?auto=format&fit=crop&q=80&w=600' }),

  // Desserts
  d({ id: 'ds1', name: 'تشيزكيك كلاسيك', description: 'تشيز كيك نيويورك الأصلي', price: '22 ريال', category: 'dessert', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ds2', name: 'تشيزكيك توت', description: 'مغطى بصوص التوت البري', price: '24 ريال', category: 'dessert', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ds3', name: 'تشيزكيك شوكولاتة', description: 'غني بالشوكولاتة الفاخرة', price: '24 ريال', category: 'dessert', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ds4', name: 'براونيز', description: 'قطعة براونيز غنية بالشوكولاتة', price: '18 ريال', category: 'dessert', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ds5', name: 'براونيز مع آيس كريم', description: 'تقدم ساخنة مع كرة آيس كريم', price: '22 ريال', category: 'dessert', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600', popular: true }),
  d({ id: 'ds6', name: 'كوكيز شوكولاتة', description: 'كوكيز طازج بقطع الشوكولاتة', price: '10 ريال', category: 'dessert', image: 'https://images.unsplash.com/photo-1499636138143-bd630f5cf38b?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ds7', name: 'كوكيز شوفان', description: 'خيار صحي ولذيذ', price: '10 ريال', category: 'dessert', image: 'https://images.unsplash.com/photo-1499636138143-bd630f5cf38b?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ds8', name: 'كرواسون سادة', description: 'مخبوز طازج بالزبدة', price: '9 ريال', category: 'dessert', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ds9', name: 'كرواسون شوكولاتة', description: 'محشو بالشوكولاتة الغنية', price: '12 ريال', category: 'dessert', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'ds10', name: 'كرواسون جبن', description: 'هش ومحشو بالجبن', price: '12 ريال', category: 'dessert', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600' }),

  // Bakery
  d({ id: 'bk1', name: 'مافن شوكولاتة', description: 'كيك مافن طري وغني', price: '12 ريال', category: 'bakery', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'bk2', name: 'مافن فانيلا', description: 'بنكهة الفانيلا الناعمة', price: '12 ريال', category: 'bakery', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'bk3', name: 'مافن توت', description: 'محشو بقطع التوت', price: '13 ريال', category: 'bakery', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'bk4', name: 'سينابون', description: 'لفائف القرفة مع الصوص الأبيض', price: '15 ريال', category: 'bakery', image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&q=80&w=600', popular: true }),
  d({ id: 'bk5', name: 'توست جبن', description: 'محمص ومحشو بالجبن الذائب', price: '14 ريال', category: 'bakery', image: 'https://images.unsplash.com/photo-1584776296906-6af761f60ca4?auto=format&fit=crop&q=80&w=600' }),
  d({ id: 'bk6', name: 'توست تركي', description: 'توست مع الديك الرومي والجبن', price: '14 ريال', category: 'bakery', image: 'https://images.unsplash.com/photo-1584776296906-6af761f60ca4?auto=format&fit=crop&q=80&w=600' }),
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800', // Interior
  'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800', // Latte Art
  'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800', // Pour over
  'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=80&w=800', // People sitting
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800', // Coffee beans
  'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80&w=800', // Cafe exterior/vibe
];

export const REVIEWS: Review[] = [
  { id: '1', name: 'أحمد محمد', rating: 5, comment: 'مكان رايق وهادي على الكورنيش، القهوة ممتازة والجلسات الخارجية جميلة جداً وقت الغروب.', date: 'قبل أسبوع' },
  { id: '2', name: 'سارة العمري', rating: 4, comment: 'الكيكة الزعفران لذيذة، والمكان شرح ويفتح النفس. أنصح فيه للعوائل.', date: 'قبل شهر' },
  { id: '3', name: 'خالد الغامدي', rating: 5, comment: 'موقعه مميز بجانب فقيه أكواريوم، والقهوة المختصة عندهم موزونة.', date: 'قبل 3 أيام' },
];