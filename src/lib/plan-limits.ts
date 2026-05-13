export const PLAN_LIMITS = {
  free: {
    maxLinks: 3,
    analytics: false,           // Нет аналитики
    customTheme: false,          // Нет кастомизации темы
    removeWatermark: false,      // Водяной знак "Powered by Link Manager"
    customAvatar: false,         // Нет аватара
    customBio: false,            // Нет bio
    linkScheduling: false,       // Нет планирования
    priority: false,             // Нет приоритетной поддержки
  },
  pro: {
    maxLinks: 999,
    analytics: true,
    customTheme: true,
    removeWatermark: true,
    customAvatar: true,
    customBio: true,
    linkScheduling: true,
    priority: true,
  },
}

export const PRO_PRICE = 5 // $5/month
