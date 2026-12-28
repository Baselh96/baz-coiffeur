import { ChairGroup } from "@/backend/models/db/appointment.db.model";
import { AppointmentDto } from "@/backend/models/dto/appointment.dto.model";
import { Locale } from "@/data/translations";
import { ExistingBookingSlot, SalonCategory, SalonServiceItem, SelectedServiceEntry } from "@/types";

// src/data/salonServices.ts


//TODO das gehört zu de Slon dtaen
export const CHAIR_CAPACITY: Record<ChairGroup, number> = {
  men: 2,   // 2 Herren-Stühle -> bis zu 2 parallele Termine
  women: 1, // 1 Damen-Stuhl -> max. 1 Termin gleichzeitig
  kids: 1,  // 1 Stuhl für Kinder-Services (bei Bedarf später anpassbar)
};

export const APOTMENT: AppointmentDto[] = [
  {
    id: "adm-1",
    date: "2026-12-24",
    startTime: "10:00",
    durationMinutes: 15,
    chairGroup: "men",
    name: "Lukas Meier",
    email: "lukas@example.ch",
    phone: "+41 79 412 33 10",
    serviceSummary: "Herren – Rasur (15 Min.)",
    notes: "Stuhl 1",
    status: "booked",
  },
  {
    id: "adm-2",
    date: "2026-12-24",
    startTime: "10:00",
    durationMinutes: 30,
    chairGroup: "men",
    name: "Omar Al-Ali",
    email: "omar@example.ch",
    phone: "+41 76 222 11 00",
    serviceSummary: "Herren – Waschen, Schneiden & Föhnen (30 Min.)",
    notes: "Stuhl 2 (parallel)",
    status: "booked",
  },
  {
    id: "adm-3",
    date: "2026-12-24",
    startTime: "11:00",
    durationMinutes: 40,
    chairGroup: "women",
    name: "Samira Haddad",
    email: "samira@example.ch",
    phone: "+41 78 555 44 11",
    serviceSummary: "Damen – Waschen, Schneiden & Föhnen (40 Min.)",
    status: "booked",
  },
  {
    id: "adm-4",
    date: shiftDate("2026-12-11", 1),
    startTime: "14:00",
    durationMinutes: 90,
    chairGroup: "women",
    name: "Elena Kuster",
    email: "elena@example.ch",
    serviceSummary: "Damen – Tönung & Föhnen (1 Std. 30 Min.)",
    status: "completed",
  },
];

export const SALON_CATEGORIES: SalonCategory[] = [
  // ================= FRAUEN =================
  {
    id: "women-cuts",
    chairGroup: "women",
    title: {
      de: "Damen – Haarschnitte & Stylings",
      en: "Women – Haircuts & Styling",
      ar: "النساء – قص الشعر والتصفيف",
    },
    items: [
      {
        id: "w-styling",
        chairGroup: "women",
        name: { de: "Damen – Styling", en: "Women – Styling", ar: "تصفيف شعر للنساء" },
        durations: [{ id: "20", minutes: 20, label: { de: "20 Min.", en: "20 min", ar: "20 دقيقة" } }],
      },
      {
        id: "w-wash-blowdry",
        chairGroup: "women",
        name: { de: "Damen – Waschen & Föhnen", en: "Women – Wash & Blow-Dry", ar: "غسل وسشوار للنساء" },
        durations: [
          { id: "15", minutes: 15, tier: "short", label: { de: "Kurz · 15 Min.", en: "Short · 15 min", ar: "قصير · 15 د" } },
          { id: "20", minutes: 20, tier: "medium", label: { de: "Mittel · 20 Min.", en: "Medium · 20 min", ar: "متوسط · 20 د" } },
          { id: "30", minutes: 30, tier: "long", label: { de: "Lang · 30 Min.", en: "Long · 30 min", ar: "طويل · 30 د" } },
        ],
      },
      {
        id: "w-cut-blowdry",
        chairGroup: "women",
        name: {
          de: "Damen – Waschen, Schneiden & Föhnen",
          en: "Women – Wash, Cut & Blow-Dry",
          ar: "غسل وقص وسشوار للنساء",
        },
        durations: [
          { id: "30", minutes: 30, tier: "short", label: { de: "Kurz · 30 Min.", en: "Short · 30 min", ar: "قصير · 30 د" } },
          { id: "35", minutes: 35, tier: "medium", label: { de: "Mittel · 35 Min.", en: "Medium · 35 min", ar: "متوسط · 35 د" } },
          { id: "40", minutes: 40, tier: "long", label: { de: "Lang · 40 Min.", en: "Long · 40 min", ar: "طويل · 40 د" } },
        ],
      },
      {
        id: "w-cut-go",
        chairGroup: "women",
        name: { de: "Damen – Cut & Go", en: "Women – Cut & Go", ar: "قص سريع للنساء" },
        durations: [{ id: "10", minutes: 10, label: { de: "10 Min.", en: "10 min", ar: "10 دقائق" } }],
      },
      {
        id: "w-keratin",
        chairGroup: "women",
        name: { de: "Damen – Keratinbehandlung", en: "Women – Keratin Treatment", ar: "علاج الكيراتين للنساء" },
        durations: [{ id: "180", minutes: 180, label: { de: "3 Std.", en: "3 hrs", ar: "3 ساعات" } }],
      },
    ],
  },
  {
    id: "women-color",
    chairGroup: "women",
    title: {
      de: "Damen – Farbe & Coloration",
      en: "Women – Color & Highlights",
      ar: "النساء – الصبغة والخصل",
    },
    items: [
      {
        id: "w-meche-top",
        chairGroup: "women",
        name: {
          de: "Damen – Mèches (Strähnen) Oberkopf",
          en: "Women – Highlights (Top Crown)",
          ar: "خصل شعر للنساء (الجزء العلوي)",
        },
        durations: [
          { id: "100", minutes: 100, tier: "short", label: { de: "Kurz · 1 Std. 40 Min.", en: "Short · 1h 40m", ar: "قصير · 1 س 40 د" } },
          { id: "140", minutes: 140, tier: "medium", label: { de: "Mittel · 2 Std. 20 Min.", en: "Medium · 2h 20m", ar: "متوسط · 2 س 20 د" } },
          { id: "170", minutes: 170, tier: "long", label: { de: "Lang · 2 Std. 50 Min.", en: "Long · 2h 50m", ar: "طويل · 2 س 50 د" } },
        ],
      },
      {
        id: "w-full-color-cut",
        chairGroup: "women",
        name: {
          de: "Damen – Färben ganzer Kopf, Schneiden & Föhnen",
          en: "Women – Full Color, Cut & Blow-Dry",
          ar: "صبغة كاملة وقص وسشوار للنساء",
        },
        durations: [{ id: "90", minutes: 90, label: { de: "1 Std. 30 Min.", en: "1h 30m", ar: "1 س 30 د" } }],
      },
      {
        id: "w-root-cut",
        chairGroup: "women",
        name: {
          de: "Damen – Ansatzfarbe, Schneiden & Föhnen",
          en: "Women – Root Touch-Up, Cut & Blow-Dry",
          ar: "صبغة جذور وقص وسشوار للنساء",
        },
        durations: [
          { id: "65", minutes: 65, tier: "short", label: { de: "Kurz · 1 Std. 5 Min.", en: "Short · 1h 5m", ar: "قصير · 1 س 5 د" } },
          { id: "75", minutes: 75, tier: "medium", label: { de: "Mittel · 1 Std. 15 Min.", en: "Medium · 1h 15m", ar: "متوسط · 1 س 15 د" } },
          { id: "90", minutes: 90, tier: "long", label: { de: "Lang · 1 Std. 30 Min.", en: "Long · 1h 30m", ar: "طويل · 1 س 30 د" } },
        ],
      },
      {
        id: "w-root",
        chairGroup: "women",
        name: { de: "Damen – Ansatzfarbe", en: "Women – Root Touch-Up", ar: "صبغة الجذور للنساء" },
        durations: [{ id: "90", minutes: 90, label: { de: "1 Std. 30 Min.", en: "1h 30m", ar: "1 س 30 د" } }],
      },
      {
        id: "w-gloss",
        chairGroup: "women",
        name: { de: "Damen – Tönung", en: "Women – Gloss / Toner", ar: "رنساج للنساء" },
        durations: [{ id: "90", minutes: 90, label: { de: "1 Std. 30 Min.", en: "1h 30m", ar: "1 س 30 د" } }],
      },
      {
        id: "w-gloss-blowdry",
        chairGroup: "women",
        name: { de: "Damen – Tönung & Föhnen", en: "Women – Gloss & Blow-Dry", ar: "رنساج وسشوار للنساء" },
        durations: [{ id: "90", minutes: 90, label: { de: "1 Std. 30 Min.", en: "1h 30m", ar: "1 س 30 د" } }],
      },
      {
        id: "w-full-color-blowdry",
        chairGroup: "women",
        name: { de: "Damen – Färben ganzer Kopf & Föhnen", en: "Women – Full Color & Blow-Dry", ar: "صبغة كاملة وسشوار للنساء" },
        durations: [{ id: "90", minutes: 90, label: { de: "1 Std. 30 Min.", en: "1h 30m", ar: "1 س 30 د" } }],
      },
    ],
  },
  {
    id: "women-wax-thread",
    chairGroup: "women",
    title: {
      de: "Gesichtshaarentfernung mit Wax & Faden",
      en: "Facial Hair Removal (Wax & Threading)",
      ar: "إزالة شعر الوجه بالشمع والخيط",
    },
    items: [
      {
        id: "w-brow-thread",
        chairGroup: "women",
        name: {
          de: "Damen – Haarentfernung mit Fadentechnik – Augenbrauen",
          en: "Women – Eyebrow Threading",
          ar: "تحديد الحواجب بالخيط للنساء",
        },
        durations: [{ id: "15", minutes: 15, label: { de: "15 Min.", en: "15 min", ar: "15 دقيقة" } }],
      },
    ],
  },
  {
    id: "women-brows-lashes",
    chairGroup: "women",
    title: {
      de: "Augenbrauen & Wimpernbehandlungen",
      en: "Brow & Lash Treatments",
      ar: "علاجات الحواجب والرموش",
    },
    items: [
      {
        id: "w-brow-tint-shape",
        chairGroup: "women",
        name: { de: "Augenbrauen färben & zupfen", en: "Eyebrow Tint & Shape", ar: "صبغ وتحديد الحواجب" },
        durations: [{ id: "20", minutes: 20, label: { de: "20 Min.", en: "20 min", ar: "20 دقيقة" } }],
      },
      {
        id: "w-brow-pluck",
        chairGroup: "women",
        name: { de: "Augenbrauen zupfen", en: "Eyebrow Tweezing", ar: "تنظيف الحواجب" },
        durations: [{ id: "15", minutes: 15, label: { de: "15 Min.", en: "15 min", ar: "15 دقيقة" } }],
      },
      {
        id: "w-brow-wax",
        chairGroup: "women",
        name: { de: "Augenbrauen Waxing", en: "Eyebrow Waxing", ar: "إزالة شعر الحواجب بالشمع" },
        durations: [{ id: "30", minutes: 30, label: { de: "30 Min.", en: "30 min", ar: "30 دقيقة" } }],
      },
      {
        id: "w-lash-lift",
        chairGroup: "women",
        name: { de: "Wimpernlifting", en: "Lash Lift", ar: "رفع الرموش" },
        durations: [{ id: "60", minutes: 60, label: { de: "1 Std.", en: "1 hr", ar: "ساعة واحدة" } }],
      },
      {
        id: "w-brow-lift",
        chairGroup: "women",
        name: { de: "Augenbrauenlifting", en: "Brow Lamination", ar: "رفع الحواجب" },
        durations: [
          { id: "30", minutes: 30, tier: "short", label: { de: "Kurz · 30 Min.", en: "Short · 30 min", ar: "قصير · 30 د" } },
          { id: "40", minutes: 40, tier: "medium", label: { de: "Mittel · 40 Min.", en: "Medium · 40 min", ar: "متوسط · 40 د" } },
          { id: "60", minutes: 60, tier: "long", label: { de: "Lang · 60 Min.", en: "Long · 60 min", ar: "طويل · 60 د" } },
        ],
      },
    ],
  },
  {
    id: "women-nails",
    chairGroup: "women",
    title: {
      de: "Manicure & Pedicure",
      en: "Manicure & Pedicure",
      ar: "العناية باليدين والقدمين",
    },
    items: [
      {
        id: "n-polygel",
        chairGroup: "women",
        name: { de: "Nagelmodellage – Neues Set mit Poligel", en: "Nail Extensions – Polygel Set", ar: "تركيب أظافر بولي جل" },
        durations: [{ id: "60", minutes: 60, label: { de: "1 Std.", en: "1 hr", ar: "ساعة واحدة" } }],
      },
      {
        id: "n-manicure",
        chairGroup: "women",
        name: { de: "Manicure", en: "Manicure", ar: "مانيكير" },
        durations: [{ id: "30", minutes: 30, label: { de: "30 Min.", en: "30 min", ar: "30 دقيقة" } }],
      },
      {
        id: "n-gel-polish",
        chairGroup: "women",
        name: { de: "Fingernägel lackieren mit Gellack", en: "Gel Nail Polish", ar: "طلاء أظافر جل" },
        durations: [{ id: "10", minutes: 10, label: { de: "10 Min.", en: "10 min", ar: "10 دقائق" } }],
      },
      {
        id: "n-pedicure",
        chairGroup: "women",
        name: { de: "Pedicure", en: "Pedicure", ar: "باديكير" },
        durations: [{ id: "60", minutes: 60, label: { de: "1 Std.", en: "1 hr", ar: "ساعة واحدة" } }],
      },
      {
        id: "n-acrylic",
        chairGroup: "women",
        name: { de: "Nagelmodellage – Neues Set mit Acryl", en: "Nail Extensions – Acrylic Set", ar: "تركيب أظافر أكريليك" },
        durations: [{ id: "60", minutes: 60, label: { de: "1 Std.", en: "1 hr", ar: "ساعة واحدة" } }],
      },
      {
        id: "n-refill",
        chairGroup: "women",
        name: { de: "Nagelmodellage", en: "Nail Modeling", ar: "تعديل الأظافر" },
        durations: [{ id: "20", minutes: 20, label: { de: "20 Min.", en: "20 min", ar: "20 دقيقة" } }],
      },
      {
        id: "n-toe-acrylic",
        chairGroup: "women",
        name: { de: "Zehennagelmodellage – Neues Set mit Acryl", en: "Toe Nail Extensions – Acrylic", ar: "تركيب أظافر القدم أكريليك" },
        durations: [{ id: "60", minutes: 60, label: { de: "1 Std.", en: "1 hr", ar: "ساعة واحدة" } }],
      },
      {
        id: "n-express-mani",
        chairGroup: "women",
        name: { de: "Express Manicure", en: "Express Manicure", ar: "مانيكير سريع" },
        durations: [{ id: "20", minutes: 20, label: { de: "20 Min.", en: "20 min", ar: "20 دقيقة" } }],
      },
      {
        id: "n-express-pedi",
        chairGroup: "women",
        name: { de: "Express Pedicure", en: "Express Pedicure", ar: "باديكير سريع" },
        durations: [{ id: "20", minutes: 20, label: { de: "20 Min.", en: "20 min", ar: "20 دقيقة" } }],
      },
      {
        id: "n-combo-shellac",
        chairGroup: "women",
        name: { de: "Manicure & Pedicure mit Gellack / Shellac", en: "Manicure & Pedicure Gel / Shellac", ar: "مانيكير وباديكير شلاك" },
        durations: [{ id: "60", minutes: 60, label: { de: "1 Std.", en: "1 hr", ar: "ساعة واحدة" } }],
      },
      {
        id: "n-pedi-shellac",
        chairGroup: "women",
        name: { de: "Pedicure mit Gellack / Shellac", en: "Pedicure Gel / Shellac", ar: "باديكير شلاك" },
        durations: [{ id: "90", minutes: 90, label: { de: "1 Std. 30 Min.", en: "1h 30m", ar: "1 س 30 د" } }],
      },
      {
        id: "n-paraffin-hands",
        chairGroup: "women",
        name: { de: "Paraffinbad – Hände", en: "Paraffin Bath – Hands", ar: "حمام برافين لليدين" },
        durations: [{ id: "20", minutes: 20, label: { de: "20 Min.", en: "20 min", ar: "20 دقيقة" } }],
      },
      {
        id: "n-paraffin-feet",
        chairGroup: "women",
        name: { de: "Paraffinbad – Füsse", en: "Paraffin Bath – Feet", ar: "حمام برافين للقدمين" },
        durations: [{ id: "20", minutes: 20, label: { de: "20 Min.", en: "20 min", ar: "20 دقيقة" } }],
      },
      {
        id: "n-paraffin-both",
        chairGroup: "women",
        name: { de: "Paraffinbad – Hände & Füsse", en: "Paraffin Bath – Hands & Feet", ar: "حمام برافين لليدين والقدمين" },
        durations: [{ id: "20", minutes: 20, label: { de: "20 Min.", en: "20 min", ar: "20 دقيقة" } }],
      },
      {
        id: "n-mani-shellac-60",
        chairGroup: "women",
        name: { de: "Manicure mit Gellack / Shellac", en: "Manicure Gel / Shellac", ar: "مانيكير شلاك" },
        durations: [{ id: "60", minutes: 60, label: { de: "1 Std.", en: "1 hr", ar: "ساعة واحدة" } }],
      },
      {
        id: "n-mani-60",
        chairGroup: "women",
        name: { de: "Manicure (Intensiv)", en: "Manicure (Extended)", ar: "مانيكير مكثف" },
        durations: [{ id: "60", minutes: 60, label: { de: "1 Std.", en: "1 hr", ar: "ساعة واحدة" } }],
      },
    ],
  },
  {
    id: "women-makeup",
    chairGroup: "women",
    title: {
      de: "Make-Up",
      en: "Make-Up",
      ar: "المكياج",
    },
    items: [
      {
        id: "w-makeup",
        chairGroup: "women",
        name: { de: "Make-Up", en: "Make-Up", ar: "مكياج" },
        durations: [{ id: "45", minutes: 45, label: { de: "45 Min.", en: "45 min", ar: "45 دقيقة" } }],
      },
    ],
  },

  // ================= HERREN =================
  {
    id: "men-cuts",
    chairGroup: "men",
    title: {
      de: "Herren – Haarschnitte & Stylings",
      en: "Men – Haircuts & Styling",
      ar: "الرجال – قص الشعر والتصفيف",
    },
    items: [
      {
        id: "m-shave",
        chairGroup: "men",
        name: { de: "Herren – Rasur", en: "Men – Shave", ar: "حلاقة للرجال" },
        durations: [{ id: "15", minutes: 15, label: { de: "15 Min.", en: "15 min", ar: "15 دقيقة" } }],
      },
      {
        id: "m-beard",
        chairGroup: "men",
        name: { de: "Herren – Bart Schneiden", en: "Men – Beard Trim", ar: "تشذيب اللحية للرجال" },
        durations: [{ id: "20", minutes: 20, label: { de: "20 Min.", en: "20 min", ar: "20 دقيقة" } }],
      },
      {
        id: "m-cut",
        chairGroup: "men",
        name: { de: "Herren – Haarschnitt", en: "Men – Haircut", ar: "قص شعر للرجال" },
        durations: [{ id: "25", minutes: 25, label: { de: "25 Min.", en: "25 min", ar: "25 دقيقة" } }],
      },
      {
        id: "m-wash-cut-blowdry",
        chairGroup: "men",
        name: { de: "Herren – Waschen, Schneiden & Föhnen", en: "Men – Wash, Cut & Blow-Dry", ar: "غسل وقص وسشوار للرجال" },
        durations: [{ id: "30", minutes: 30, label: { de: "30 Min.", en: "30 min", ar: "30 دقيقة" } }],
      },
      {
        id: "m-student",
        chairGroup: "men",
        name: {
          de: "Herren – Studenten bis 20 Jahre – Haarschnitt",
          en: "Men – Students up to 20 – Haircut",
          ar: "قص شعر للطلاب حتى 20 سنة",
        },
        durations: [{ id: "30", minutes: 30, label: { de: "30 Min.", en: "30 min", ar: "30 دقيقة" } }],
      },
    ],
  },
  {
    id: "men-color",
    chairGroup: "men",
    title: {
      de: "Herren – Farbe & Grauhaarkaschierung",
      en: "Men – Color & Grey Blending",
      ar: "الرجال – صبغة وإخفاء الشيب",
    },
    items: [
      {
        id: "m-color",
        chairGroup: "men",
        name: { de: "Herren – Färben", en: "Men – Hair Color", ar: "صبغة شعر للرجال" },
        durations: [{ id: "65", minutes: 65, label: { de: "1 Std. 5 Min.", en: "1h 5m", ar: "1 س 5 د" } }],
      },
      {
        id: "m-color-cut",
        chairGroup: "men",
        name: {
          de: "Herren – Färben, Schneiden & Styling",
          en: "Men – Color, Cut & Styling",
          ar: "صبغة وقص وتصفيف للرجال",
        },
        durations: [{ id: "90", minutes: 90, label: { de: "1 Std. 30 Min.", en: "1h 30m", ar: "1 س 30 د" } }],
      },
    ],
  },

  // ================= KINDER =================
  {
    id: "kids-cuts",
    chairGroup: "kids",
    title: {
      de: "Kinder – Haarschnitte & Stylings",
      en: "Kids – Haircuts & Styling",
      ar: "الأطفال – قص الشعر والتصفيف",
    },
    items: [
      {
        id: "k-girl",
        chairGroup: "kids",
        name: { de: "Mädchen – Haarschnitt (bis 16 Jahre)", en: "Girls – Haircut (up to 16)", ar: "قص شعر للبنات (حتى 16 سنة)" },
        durations: [{ id: "20", minutes: 20, label: { de: "20 Min.", en: "20 min", ar: "20 دقيقة" } }],
      },
      {
        id: "k-boy",
        chairGroup: "kids",
        name: { de: "Jungen – Haarschnitt (bis 16 Jahre)", en: "Boys – Haircut (up to 16)", ar: "قص شعر للأولاد (حتى 16 سنة)" },
        durations: [{ id: "20", minutes: 20, label: { de: "20 Min.", en: "20 min", ar: "20 دقيقة" } }],
      },
    ],
  },

  {
    id: "consultation",
    chairGroup: "women",
    title: {
      de: "Beratung vor Ort",
      en: "In-Salon Consultation",
      ar: "استشارة في الصالون",
    },
    items: [
      {
        id: "c-onsite",
        chairGroup: "women",
        name: {
          de: "Persönliche Beratung vor Ort",
          en: "Personal In-Salon Consultation",
          ar: "استشارة شخصية في الصالون",
        },
        durations: [
          {
            id: "30",
            minutes: 30,
            label: { de: "30 Min.", en: "30 min", ar: "30 د" },
          },
        ],
      },
    ],
  }
];

export function findServiceById(serviceId: string): SalonServiceItem | undefined {
  for (const cat of SALON_CATEGORIES) {
    const found = cat.items.find((item) => item.id === serviceId);
    if (found) return found;
  }
  return undefined;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function getDominantChairGroup(
  selectedServices: SelectedServiceEntry[]
): ChairGroup {
  if (selectedServices.some((s) => s.chairGroup === "women")) return "women";
  if (selectedServices.some((s) => s.chairGroup === "kids")) return "kids";
  return "men";
}

export function isSlotAvailable(params: {
  date: string;
  startTime: string;
  totalMinutes: number;
  chairGroup: ChairGroup;
  bookings: ExistingBookingSlot[];
}): boolean {
  const { date, startTime, totalMinutes, chairGroup, bookings } = params;
  const start = toMinutes(startTime);
  const end = start + Math.max(totalMinutes, 15);
  const capacity = CHAIR_CAPACITY[chairGroup];

  const overlappingCount = bookings.filter((b) => {
    if (b.date !== date || b.status !== "booked" || b.chairGroup !== chairGroup) {
      return false;
    }
    const bStart = toMinutes(b.startTime);
    const bEnd = bStart + b.durationMinutes;
    return start < bEnd && end > bStart;
  }).length;

  return overlappingCount < capacity;
}

export function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function getSlotsForDate(dateStr: string): string[] {
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return [];
  const day = new Date(y, m - 1, d).getDay();
  if (day === 0) return [];
  const endHour = day === 6 ? 18 : 19;
  const slots: string[] = [];
  for (let h = 9; h < endHour; h++) {
    const hh = String(h).padStart(2, "0");
    slots.push(`${hh}:00`, `${hh}:30`);
  }
  return slots;
}

function buildTimeSlotsForDay(params: {
  dateIso: string;
  todayIso: string;
  nowMinutes: number;
  totalMinutes: number;
  chairGroup: ChairGroup;
  bookings: AppointmentDto[];
}): Array<{ time: string; disabled: boolean; reason?: "past" | "full" }> {
  const { dateIso, todayIso, nowMinutes, totalMinutes, chairGroup, bookings } = params;
  const [y, m, d] = dateIso.split("-").map(Number);
  if (!y || !m || !d) return [];

  const dayOfWeek = new Date(y, m - 1, d).getDay();
  if (dayOfWeek === 0) return []; // Sonntag geschlossen

  const openMin = 9 * 60; // 09:00
  const closeMin = (dayOfWeek === 6 ? 18 : 19) * 60; // Sa 18:00, Mo-Fr 19:00
  const maxEndMin = closeMin + 10; // Max. 10 Min. nach Salon-Schluss

  const relevantBookings = bookings.filter(
    (b) => b.date === dateIso && b.status === "booked" && b.chairGroup === chairGroup
  );

  // 1. Default: 30-Minuten-Raster
  const candidateMins = new Set<number>();
  for (let t = openMin; t + totalMinutes <= maxEndMin; t += 30) {
    candidateMins.add(t);
  }

  // 2. Exakte Endzeiten einfügen, wenn ein Termin nicht auf 30 Min. endet (z. B. 10:15, 11:40)
  for (const b of relevantBookings) {
    const bEnd = toMin(b.startTime) + b.durationMinutes;
    if (bEnd % 30 !== 0 && bEnd >= openMin && bEnd + totalMinutes <= maxEndMin) {
      candidateMins.add(bEnd);
    }
  }

  const cap = CHAIR_CAPACITY[chairGroup];
  const sorted = Array.from(candidateMins).sort((a, b) => a - b);

  return sorted.map((start) => {
    const end = start + totalMinutes;
    const isPast = dateIso < todayIso || (dateIso === todayIso && start <= nowMinutes);

    // Prüfen, ob im gesamten Zeitraum [start, end) durchgehend ein Stuhl frei bleibt
    // (d. h. auch bei parallelen Buchungen im Intervall darf die Belegung nie >= cap sein)
    const relevantIntervals = relevantBookings
      .map((b) => ({
        start: toMin(b.startTime),
        end: toMin(b.startTime) + b.durationMinutes,
      }))
      .filter((iv) => start < iv.end && end > iv.start);

    let isFull = false;
    if (relevantIntervals.length >= cap) {
      // Prüfe an jedem relevanten Start-/Endpunkt (sowie am Slot-Start), ob die gleichzeitige Belegung < cap bleibt
      const checkPoints = new Set<number>([start]);
      for (const iv of relevantIntervals) {
        if (iv.start > start && iv.start < end) checkPoints.add(iv.start);
      }

      for (const pt of checkPoints) {
        const concurrent = relevantIntervals.filter((iv) => pt >= iv.start && pt < iv.end).length;
        if (concurrent >= cap) {
          isFull = true;
          break;
        }
      }
    }

    return {
      time: fromMin(start),
      disabled: isPast || isFull,
      reason: isPast ? "past" : isFull ? "full" : undefined,
    };
  });
}

function fromMin(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}


function toMin(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}


export function formatDisplayDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}.${m}.${y}`;
}

export function getWeekDates(iso: string): string[] {
  const [y, m, d] = iso.split("-").map(Number);
  const mondayOffset = (new Date(y, m - 1, d).getDay() + 6) % 7;
  const monday = new Date(y, m - 1, d - mondayOffset);

  return Array.from({ length: 6 }, (_, i) => {
    const dt = new Date(monday);
    dt.setDate(monday.getDate() + i);
    return toIsoDate(dt);
  });
}

export function shiftDate(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return toIsoDate(dt);
}

export function getNextAvailableDate(): string {
  const d = new Date();
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  return toIsoDate(d);
}
