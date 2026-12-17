import { reactive, computed, watch } from 'vue'
import imgHero from '../assets/figma/kambing-guling-hero.png'
import imgBuffet from '../assets/figma/gallery-buffet.png'
import imgChef from '../assets/figma/gallery-chef-outdoor.png'
import imgCorporate from '../assets/images/corporate-gathering.jpg'
import imgFamily from '../assets/images/family-gathering.jpg'
import imgWedding from '../assets/images/wedding-aqiqah.jpg'
import imgDetailPenyajian from '../assets/images/detail-penyajian.jpg'
import avatarBudi from '../assets/figma/avatar-budi.png'
import avatarRina from '../assets/figma/avatar-rina.png'
import avatarAndi from '../assets/figma/avatar-andi.png'

const STORAGE_KEY = 'dinoyo_site_store_v3'

const defaultState = {
  isAdminLoggedIn: false,
  adminUser: 'Admin',
  packages: [
    {
      id: 1,
      slug: 'paket-premium',
      badge: 'Pilihan Populer',
      name: 'Paket Premium',
      shortMeta: 'Kambing guling utuh · side dish lengkap',
      description:
        'Paket lengkap untuk acara besar dengan pilihan menu utama, side dish, dan layanan masak langsung.',
      priceText: 'Rp 8.500.000',
      priceOrder: 3,
      size: 'Besar',
      portions: '80–120 porsi',
      portionCategory: 'Besar (>80)',
      visible: true,
      image: imgHero,
      features: [
        'Kambing guling utuh',
        'Side dish lengkap',
        'Layanan masak di lokasi',
      ],
      inclusions: [
        {
          title: 'Menu utama',
          description:
            'Kambing guling utuh sebagai hidangan utama. Ukuran dan jumlah disesuaikan dengan kebutuhan acara.',
        },
        {
          title: 'Menu pendamping',
          description:
            'Side dish lengkap. Pilihan dan komposisi menu didiskusikan bersama tim saat konsultasi.',
        },
        {
          title: 'Layanan di lokasi',
          description:
            'Persiapan logistik dan layanan masak langsung di lokasi acara, sesuai koordinasi kebutuhan event.',
        },
      ],
    },
    {
      id: 2,
      slug: 'paket-keluarga',
      badge: 'Pilihan Keluarga',
      name: 'Paket Keluarga',
      shortMeta: 'Contoh paket · rincian belum dikonfirmasi',
      description:
        'Paket ringkas untuk gathering kecil hingga perayaan keluarga dengan porsi yang lebih fleksibel.',
      priceText: 'Rp 3.500.000',
      priceOrder: 1,
      size: 'Kecil',
      portions: '30–50 porsi',
      portionCategory: 'Kecil (30–50)',
      visible: true,
      image: imgFamily,
      features: [
        'Porsi lebih fleksibel',
        'Menu ringkas',
        'Cocok untuk gathering kecil',
      ],
      inclusions: [
        {
          title: 'Menu utama',
          description:
            'Kambing guling pilihan dengan ukuran sedang yang ideal untuk acara kumpul keluarga dan silaturahmi.',
        },
        {
          title: 'Menu pendamping',
          description:
            'Lontong atau nasi hangat, bumbu kecap khas Dinoyo, gulai hangat, serta acar segar pendamping.',
        },
        {
          title: 'Layanan di lokasi',
          description:
            'Pengantaran siap saji atau pemanggangan langsung di rumah sesuai luas area dan jadwal acara keluarga.',
        },
      ],
    },
    {
      id: 3,
      slug: 'paket-corporate',
      badge: 'Pilihan Event',
      name: 'Paket Corporate',
      shortMeta: 'Acara perusahaan · layanan terstruktur',
      description:
        'Paket khusus untuk acara perusahaan, workshop, dan gathering tim dengan layanan yang lebih terstruktur.',
      priceText: 'Rp 5.500.000',
      priceOrder: 2,
      size: 'Sedang',
      portions: '50–80 porsi',
      portionCategory: 'Sedang (50–80)',
      visible: true,
      image: imgCorporate,
      features: [
        'Menu terstruktur',
        'Layanan profesional',
        'Cocok untuk acara perusahaan',
      ],
      inclusions: [
        {
          title: 'Menu utama',
          description:
            'Kambing guling utuh dengan standar porsi terukur dan penyajian rapi untuk tamu perusahaan.',
        },
        {
          title: 'Menu pendamping',
          description:
            'Kombinasi side dish lengkap, saus khas, serta opsi minuman dan dessert yang dapat dikustomisasi.',
        },
        {
          title: 'Layanan di lokasi',
          description:
            'Tim berseragam profesional, koordinasi loading dock/venue, dan live carving di lokasi acara kantor.',
        },
      ],
    },
  ],
  adminPromoList: [
    {
      id: 101,
      linkedSlug: 'paket-premium',
      name: 'Paket Premium',
      subtitle: 'Kambing guling utuh · side dish lengkap',
      priceText: 'Rp 8.500.000',
      visible: true,
    },
    {
      id: 102,
      linkedSlug: 'paket-keluarga',
      name: 'Paket Acara Keluarga',
      subtitle: 'Contoh paket · rincian belum dikonfirmasi',
      priceText: 'Rp 3.500.000',
      visible: false,
    },
    {
      id: 103,
      linkedSlug: 'paket-corporate',
      name: 'Promo Acara Spesial',
      subtitle: 'Contoh promo · periode belum diisi',
      priceText: 'Rp 5.500.000',
      visible: false,
    },
  ],
  galleryItems: [
    {
      id: 1,
      title: 'Corporate Gathering',
      category: 'Corporate',
      meta: 'Corporate · Dokumentasi acara kantor',
      description:
        'Ilustrasi penataan menu untuk acara kantor dengan pilihan utama dan side dish.',
      shortHomeDesc:
        'Contoh penataan menu untuk acara kantor dengan pilihan utama dan side dish.',
      image: imgCorporate,
      visible: true,
      showInAdmin: true,
      adminTitle: 'Corporate Gathering',
    },
    {
      id: 2,
      title: 'Family Gathering',
      category: 'Family Gathering',
      meta: 'Family · Suasana kumpul keluarga',
      description:
        'Contoh pilihan menu untuk acara keluarga dengan porsi yang lebih fleksibel.',
      shortHomeDesc:
        'Contoh pilihan menu untuk acara keluarga dengan porsi yang lebih fleksibel.',
      image: imgFamily,
      visible: true,
      showInAdmin: false,
    },
    {
      id: 3,
      title: 'Wedding & Aqiqah',
      category: 'Wedding & Aqiqah',
      meta: 'Wedding & Aqiqah · Penataan resepsi',
      description:
        'Contoh pilihan menu untuk acara spesial dengan penataan yang lebih rapi.',
      shortHomeDesc:
        'Contoh pilihan menu untuk acara spesial dengan penataan yang lebih rapi.',
      image: imgWedding,
      visible: true,
      showInAdmin: false,
    },
    {
      id: 4,
      title: 'Penataan Buffet',
      category: 'Detail Penataan',
      meta: 'Event · Ilustrasi contoh',
      description:
        'Contoh penataan meja buffet dengan menu utama, side dish, dan presentasi yang rapi.',
      image: imgBuffet,
      visible: true,
      showInAdmin: true,
      adminTitle: 'Penataan hidangan acara',
      adminVisible: false,
    },
    {
      id: 5,
      title: 'Outdoor Setup',
      category: 'Detail Penataan',
      meta: 'Layanan · Ilustrasi contoh',
      description:
        'Contoh penataan acara outdoor dengan penempatan menu dan layanan masak langsung.',
      image: imgChef,
      visible: true,
      showInAdmin: true,
      adminTitle: 'Persiapan layanan di lokasi',
      adminVisible: false,
    },
    {
      id: 6,
      title: 'Detail Penyajian',
      category: 'Detail Penataan',
      meta: 'Menu · Hidangan lengkap & side dish',
      description:
        'Contoh detail penyajian menu, garnish, gulai, lontong, dan sambal kecap yang siap disajikan.',
      image: imgDetailPenyajian,
      visible: true,
      showInAdmin: false,
    },
  ],
  testimonials: [
    {
      id: 1,
      name: 'Budi Santoso',
      initials: 'PE',
      eventLabel: 'Gathering Keluarga',
      homeSubtitle: 'Contoh pelanggan — Gathering Keluarga',
      quote:
        'Pelayanan tim sangat profesional, menu disiapkan dengan rapi, dan tamu sangat puas dengan rasa kambing gulingnya.',
      avatar: avatarBudi,
      rating: 5,
      visible: true,
      isExample: true,
    },
    {
      id: 2,
      name: 'Rina Pratama',
      initials: 'CE',
      eventLabel: 'Corporate Event',
      homeSubtitle: 'Contoh pelanggan — Corporate Event',
      quote:
        'Kualitas menu sangat baik, komunikasi tim responsif, dan proses masak di lokasi berjalan lancar tanpa kendala.',
      avatar: avatarRina,
      rating: 5,
      visible: true,
      isExample: true,
    },
    {
      id: 3,
      name: 'Andi Wijaya',
      initials: 'WA',
      eventLabel: 'Wedding & Aqiqah',
      homeSubtitle: 'Contoh pelanggan — Wedding & Aqiqah',
      quote:
        'Pilihan menu lengkap, presentasi menarik, dan tim sangat membantu saat acara berlangsung.',
      avatar: avatarAndi,
      rating: 5,
      visible: true,
      isExample: true,
    },
  ],
  adminTestimonials: [
    {
      id: 201,
      name: 'Pelanggan contoh A',
      meta: 'Acara keluarga · Contoh',
      rating: 5,
      quote: 'Sajiannya lezat dan persiapan acara terasa lebih mudah.',
      visible: true,
    },
    {
      id: 202,
      name: 'Pelanggan contoh B',
      meta: 'Acara kantor · Contoh',
      rating: 5,
      quote: 'Tim membantu menyiapkan hidangan sesuai kebutuhan acara.',
      visible: false,
    },
  ],
  contact: {
    whatsapp: '',
    email: '',
    address: '',
  },
  consultations: [],
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return structuredClone(defaultState)
    const parsed = JSON.parse(raw)
    return {
      ...structuredClone(defaultState),
      ...parsed,
      contact: {
        ...defaultState.contact,
        ...(parsed.contact || {}),
      },
    }
  } catch {
    return structuredClone(defaultState)
  }
}

const state = reactive(loadState())

watch(
  () => ({
    isAdminLoggedIn: state.isAdminLoggedIn,
    adminUser: state.adminUser,
    packages: state.packages,
    adminPromoList: state.adminPromoList,
    galleryItems: state.galleryItems,
    testimonials: state.testimonials,
    adminTestimonials: state.adminTestimonials,
    contact: state.contact,
    consultations: state.consultations,
  }),
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
    } catch {
      // Ignore quota errors
    }
  },
  { deep: true }
)

export function parsePrice(text) {
  const digits = String(text || '').replace(/[^\d]/g, '')
  return digits ? Number(digits) : 0
}

export function formatRupiah(value) {
  return 'Rp ' + Number(value || 0).toLocaleString('id-ID')
}

function buildInitials(name) {
  const words = (name || '').trim().split(/\s+/).filter(Boolean)
  return (
    words
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'PL'
  )
}

export function useSiteStore() {
  const visiblePackages = computed(() => state.packages.filter((p) => p.visible))
  const visibleGallery = computed(() => state.galleryItems.filter((g) => g.visible))
  const visibleTestimonials = computed(() => state.testimonials.filter((t) => t.visible))

  const displayWhatsapp = computed(() => state.contact.whatsapp.trim() || 'Kontak belum diisi')
  const displayEmail = computed(() => state.contact.email.trim() || 'Kontak belum diisi')
  const displayAddress = computed(() => state.contact.address.trim() || 'Alamat belum diisi')

  function getPackageBySlug(slug) {
    return state.packages.find((p) => p.slug === slug) || state.packages[0]
  }

  function buildWhatsAppUrl(
    prefillMessage = 'Halo Kambing Guling Dinoyo, saya ingin konsultasi paket acara.'
  ) {
    const cleaned = state.contact.whatsapp.replace(/[^\d]/g, '')
    if (!cleaned) return null
    return `https://wa.me/${cleaned}?text=${encodeURIComponent(prefillMessage)}`
  }

  function submitConsultation(payload) {
    state.consultations.unshift({
      id: Date.now(),
      ...payload,
      createdAt: new Date().toISOString(),
    })
  }

  function deleteConsultation(id) {
    const idx = state.consultations.findIndex((c) => c.id === id)
    if (idx !== -1) state.consultations.splice(idx, 1)
  }

  function loginAdmin(username) {
    state.isAdminLoggedIn = true
    state.adminUser = username?.trim() || 'Admin'
  }

  function logoutAdmin() {
    state.isAdminLoggedIn = false
  }

  function saveAdminPromo(item) {
    const idx = state.adminPromoList.findIndex((p) => p.id === item.id)
    if (idx !== -1) {
      state.adminPromoList[idx] = { ...state.adminPromoList[idx], ...item }
      const linkedSlug = state.adminPromoList[idx].linkedSlug
      if (linkedSlug) {
        const pubPkg = state.packages.find((p) => p.slug === linkedSlug)
        if (pubPkg) {
          pubPkg.name = item.name
          pubPkg.shortMeta = item.subtitle || pubPkg.shortMeta
          pubPkg.priceText = item.priceText || 'Hubungi untuk penawaran'
          pubPkg.visible = Boolean(item.visible)
        }
      }
    } else {
      const slug =
        item.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') || `paket-${Date.now()}`
      const newId = Date.now()
      state.adminPromoList.push({
        id: newId,
        linkedSlug: slug,
        name: item.name,
        subtitle: item.subtitle || 'Paket baru · detail melalui konsultasi',
        priceText: item.priceText || 'Hubungi untuk penawaran',
        visible: Boolean(item.visible),
      })
      state.packages.push({
        id: newId,
        slug,
        badge: 'Paket Baru',
        name: item.name,
        shortMeta: item.subtitle || 'Paket baru · detail melalui konsultasi',
        description:
          item.subtitle ||
          'Paket katering kambing guling yang dapat disesuaikan dengan kebutuhan acara Anda.',
        priceText: item.priceText || 'Hubungi untuk penawaran',
        priceOrder: state.packages.length + 1,
        size: 'Sedang',
        portions: '50–80 porsi',
        portionCategory: 'Sedang (50–80)',
        visible: Boolean(item.visible),
        image: imgHero,
        features: [
          'Kambing guling pilihan',
          'Menu pendamping fleksibel',
          'Layanan masak di lokasi',
        ],
        inclusions: [
          {
            title: 'Menu utama',
            description: 'Kambing guling utuh disesuaikan dengan kebutuhan acara.',
          },
          {
            title: 'Menu pendamping',
            description: 'Pilihan side dish didiskusikan saat konsultasi.',
          },
          {
            title: 'Layanan di lokasi',
            description: 'Persiapan logistik dan layanan masak langsung di lokasi.',
          },
        ],
      })
    }
  }

  function deleteAdminPromo(id) {
    const idx = state.adminPromoList.findIndex((p) => p.id === id)
    if (idx !== -1) {
      const removed = state.adminPromoList[idx]
      state.adminPromoList.splice(idx, 1)
      if (removed.linkedSlug) {
        const pubIdx = state.packages.findIndex((p) => p.slug === removed.linkedSlug)
        if (pubIdx !== -1) state.packages.splice(pubIdx, 1)
      }
    }
  }

  function saveGalleryItem(item) {
    const idx = state.galleryItems.findIndex((g) => g.id === item.id)
    if (idx !== -1) {
      state.galleryItems[idx] = { ...state.galleryItems[idx], ...item }
    } else {
      state.galleryItems.push({
        id: Date.now(),
        title: item.title,
        adminTitle: item.title,
        category: item.category || 'Detail Penataan',
        meta: `${item.category || 'Event'} · Dokumentasi baru`,
        description:
          item.description || 'Dokumentasi penataan hidangan dan pelaksanaan acara.',
        image: item.image || imgBuffet,
        visible: item.visible ?? true,
        showInAdmin: true,
        adminVisible: item.visible ?? true,
      })
    }
  }

  function deleteGalleryItem(id) {
    const idx = state.galleryItems.findIndex((g) => g.id === id)
    if (idx !== -1) {
      state.galleryItems.splice(idx, 1)
    }
  }

  function saveAdminTestimonial(item) {
    const idx = state.adminTestimonials.findIndex((t) => t.id === item.id)
    let adminId = item.id
    if (idx !== -1) {
      state.adminTestimonials[idx] = { ...state.adminTestimonials[idx], ...item }
    } else {
      adminId = Date.now()
      state.adminTestimonials.push({
        id: adminId,
        name: item.name,
        meta: item.meta || 'Acara pelanggan · Baru',
        rating: Number(item.rating) || 5,
        quote: item.quote,
        visible: Boolean(item.visible),
      })
    }

    // Sync directly to public testimonials list
    const pubIdx = state.testimonials.findIndex((t) => t.linkedAdminId === adminId)
    const syncedPayload = {
      id: pubIdx !== -1 ? state.testimonials[pubIdx].id : adminId + 1,
      linkedAdminId: adminId,
      name: item.name,
      initials: buildInitials(item.name),
      eventLabel: item.meta || 'Acara Pelanggan',
      homeSubtitle: item.meta || 'Pelanggan Dinoyo',
      quote: item.quote,
      avatar: avatarBudi,
      rating: Number(item.rating) || 5,
      visible: Boolean(item.visible),
      isExample: false,
    }

    if (pubIdx !== -1) {
      state.testimonials[pubIdx] = { ...state.testimonials[pubIdx], ...syncedPayload }
    } else if (item.visible) {
      state.testimonials.unshift(syncedPayload)
    }
  }

  function deleteAdminTestimonial(id) {
    const idx = state.adminTestimonials.findIndex((t) => t.id === id)
    if (idx !== -1) {
      state.adminTestimonials.splice(idx, 1)
    }
    const pubIdx = state.testimonials.findIndex((t) => t.linkedAdminId === id)
    if (pubIdx !== -1) {
      state.testimonials.splice(pubIdx, 1)
    }
  }

  function updateContact(nextContact) {
    state.contact.whatsapp = nextContact.whatsapp ?? ''
    state.contact.email = nextContact.email ?? ''
    state.contact.address = nextContact.address ?? ''
  }

  function resetDemoData() {
    localStorage.removeItem(STORAGE_KEY)
    Object.assign(state, structuredClone(defaultState))
  }

  return {
    state,
    visiblePackages,
    visibleGallery,
    visibleTestimonials,
    displayWhatsapp,
    displayEmail,
    displayAddress,
    getPackageBySlug,
    buildWhatsAppUrl,
    submitConsultation,
    deleteConsultation,
    loginAdmin,
    logoutAdmin,
    saveAdminPromo,
    deleteAdminPromo,
    saveGalleryItem,
    deleteGalleryItem,
    saveAdminTestimonial,
    deleteAdminTestimonial,
    updateContact,
    resetDemoData,
  }
}
