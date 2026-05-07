export type AppointmentStatus = 'CONFIRMED' | 'PENDING' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW'
export type PaymentStatus = 'SUCCEEDED' | 'PENDING' | 'FAILED' | 'REFUNDED'
export type PaymentMethod = 'CARD' | 'CASH' | 'VOUCHER'
export type CampaignStatus = 'DRAFT' | 'SCHEDULED' | 'SENT' | 'CANCELLED'
export type CampaignType = 'EMAIL' | 'SMS' | 'PUSH'
export type AdminRole = 'SUPER_ADMIN' | 'ADMIN' | 'MANAGER' | 'STAFF'

export type MockAdminUser = {
  id: string
  email: string
  firstName: string
  lastName: string
  role: AdminRole
  password: string
  deletedAt: null
}

export type MockClient = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  loyaltyPoints: number
  totalSpend: number
  lastVisit: Date | null
  createdAt: Date
}

export type MockTherapist = {
  id: string
  firstName: string
  lastName: string
  bio: string
  specialties: string[]
  appointmentCount: number
  rating: number
  isActive: boolean
}

export type MockTreatmentCategory = {
  id: string
  name: string
}

export type MockTreatment = {
  id: string
  name: string
  description: string
  basePrice: number
  duration: number
  categoryId: string
  category: { name: string }
}

export type MockAppointment = {
  id: string
  startTime: Date
  endTime: Date
  status: AppointmentStatus
  totalPrice: number
  depositPaid: boolean
  notes: string | null
  client: { id: string; firstName: string; lastName: string }
  therapist: { firstName: string; lastName: string }
  treatment: { name: string; duration: number }
}

export type MockPayment = {
  id: string
  amount: number
  status: PaymentStatus
  method: PaymentMethod
  createdAt: Date
  client: { firstName: string; lastName: string }
  treatment: { name: string }
}

export type MockCampaign = {
  id: string
  name: string
  type: CampaignType
  status: CampaignStatus
  subject: string
  body: string
  sentAt: Date | null
  recipientCount: number
  openRate: number | null
  clickRate: number | null
  createdAt: Date
}

export type MockAuditLog = {
  id: string
  action: string
  entityType: string
  createdAt: Date
  admin: { firstName: string; lastName: string }
}

// ── Admin Users ──────────────────────────────────────────────────────────────

export const mockAdminUsers: MockAdminUser[] = [
  { id: 'a1', email: 'admin@antigravity.com', firstName: 'Sarah', lastName: 'Williams', role: 'SUPER_ADMIN', password: 'admin123', deletedAt: null },
  { id: 'a2', email: 'manager@antigravity.com', firstName: 'James', lastName: 'Chen', role: 'MANAGER', password: 'manager123', deletedAt: null },
  { id: 'a3', email: 'staff@antigravity.com', firstName: 'Priya', lastName: 'Sharma', role: 'STAFF', password: 'staff123', deletedAt: null },
]

// ── Clients ──────────────────────────────────────────────────────────────────

export const mockClients: MockClient[] = [
  { id: 'c1', firstName: 'Emma', lastName: 'Thompson', email: 'emma.t@example.com', phone: '07700 900123', loyaltyPoints: 320, totalSpend: 87500, lastVisit: new Date('2026-04-28'), createdAt: new Date('2024-03-12') },
  { id: 'c2', firstName: 'Sophie', lastName: 'Clarke', email: 'sophie.c@example.com', phone: '07700 900124', loyaltyPoints: 145, totalSpend: 42000, lastVisit: new Date('2026-05-02'), createdAt: new Date('2024-07-20') },
  { id: 'c3', firstName: 'Amelia', lastName: 'Harrison', email: 'amelia.h@example.com', phone: '07700 900125', loyaltyPoints: 560, totalSpend: 156000, lastVisit: new Date('2026-04-30'), createdAt: new Date('2023-11-05') },
  { id: 'c4', firstName: 'Olivia', lastName: 'Bennett', email: 'olivia.b@example.com', phone: '07700 900126', loyaltyPoints: 90, totalSpend: 27500, lastVisit: new Date('2026-04-15'), createdAt: new Date('2025-01-18') },
  { id: 'c5', firstName: 'Isabella', lastName: 'Wright', email: 'isabella.w@example.com', phone: '07700 900127', loyaltyPoints: 210, totalSpend: 63000, lastVisit: new Date('2026-05-01'), createdAt: new Date('2024-09-07') },
  { id: 'c6', firstName: 'Charlotte', lastName: 'Davis', email: 'charlotte.d@example.com', phone: '07700 900128', loyaltyPoints: 75, totalSpend: 22000, lastVisit: new Date('2026-04-10'), createdAt: new Date('2025-02-28') },
  { id: 'c7', firstName: 'Mia', lastName: 'Johnson', email: 'mia.j@example.com', phone: '07700 900129', loyaltyPoints: 430, totalSpend: 118000, lastVisit: new Date('2026-04-29'), createdAt: new Date('2023-08-14') },
  { id: 'c8', firstName: 'Ava', lastName: 'Wilson', email: 'ava.w@example.com', phone: '07700 900130', loyaltyPoints: 0, totalSpend: 8500, lastVisit: new Date('2026-03-22'), createdAt: new Date('2025-04-01') },
  { id: 'c9', firstName: 'Grace', lastName: 'Taylor', email: 'grace.t@example.com', phone: '07700 900131', loyaltyPoints: 185, totalSpend: 54000, lastVisit: new Date('2026-05-03'), createdAt: new Date('2024-05-16') },
  { id: 'c10', firstName: 'Lily', lastName: 'Anderson', email: 'lily.a@example.com', phone: '07700 900132', loyaltyPoints: 295, totalSpend: 82000, lastVisit: new Date('2026-04-25'), createdAt: new Date('2024-01-09') },
  { id: 'c11', firstName: 'Freya', lastName: 'Martinez', email: 'freya.m@example.com', phone: '07700 900133', loyaltyPoints: 50, totalSpend: 15000, lastVisit: new Date('2026-04-20'), createdAt: new Date('2025-03-15') },
  { id: 'c12', firstName: 'Zara', lastName: 'Patel', email: 'zara.p@example.com', phone: '07700 900134', loyaltyPoints: 720, totalSpend: 198000, lastVisit: new Date('2026-05-04'), createdAt: new Date('2023-06-20') },
]

// ── Therapists ───────────────────────────────────────────────────────────────

export const mockTherapists: MockTherapist[] = [
  { id: 't1', firstName: 'Natalie', lastName: 'Stone', bio: 'Senior therapist specialising in holistic massage and deep tissue work. 8 years of experience delivering transformative treatments.', specialties: ['Swedish Massage', 'Deep Tissue', 'Hot Stone'], appointmentCount: 342, rating: 4.9, isActive: true },
  { id: 't2', firstName: 'Chloe', lastName: 'Rivers', bio: 'Certified beauty therapist focusing on advanced facial treatments and skin health. Expert in anti-aging protocols.', specialties: ['Classic Facial', 'Anti-Aging Facial', 'LED Therapy'], appointmentCount: 287, rating: 4.8, isActive: true },
  { id: 't3', firstName: 'Maya', lastName: 'Bloom', bio: 'Expert nail technician with a passion for creative designs and nail health. Trained in the latest gel and shellac techniques.', specialties: ['Manicure', 'Pedicure', 'Gel Nails'], appointmentCount: 198, rating: 4.7, isActive: true },
  { id: 't4', firstName: 'Rosa', lastName: 'Kim', bio: 'Holistic therapist trained in reflexology, aromatherapy, and pregnancy massage. Brings a mindful, nurturing approach to every session.', specialties: ['Reflexology', 'Aromatherapy', 'Pregnancy Massage'], appointmentCount: 156, rating: 4.9, isActive: true },
  { id: 't5', firstName: 'Laura', lastName: 'Banks', bio: 'Sports massage specialist and body treatment expert with a physiotherapy background. Currently on leave.', specialties: ['Sports Massage', 'Body Wrap', 'Exfoliation'], appointmentCount: 124, rating: 4.6, isActive: false },
]

// ── Treatment Categories & Treatments ────────────────────────────────────────

export const mockCategories: MockTreatmentCategory[] = [
  { id: 'cat1', name: 'Massage' },
  { id: 'cat2', name: 'Facials' },
  { id: 'cat3', name: 'Body Treatments' },
  { id: 'cat4', name: 'Nails' },
]

export const mockTreatments: MockTreatment[] = [
  { id: 'tr1', name: 'Swedish Massage', description: 'A relaxing full-body massage using long, flowing strokes to ease tension and improve circulation.', basePrice: 7500, duration: 60, categoryId: 'cat1', category: { name: 'Massage' } },
  { id: 'tr2', name: 'Deep Tissue Massage', description: 'Targets deeper muscle layers to relieve chronic tension and muscular pain.', basePrice: 8500, duration: 60, categoryId: 'cat1', category: { name: 'Massage' } },
  { id: 'tr3', name: 'Hot Stone Massage', description: 'Warm basalt stones melt away tension and soothe tired muscles for deep relaxation.', basePrice: 11000, duration: 90, categoryId: 'cat1', category: { name: 'Massage' } },
  { id: 'tr4', name: 'Pregnancy Massage', description: 'Gentle, nurturing massage specifically adapted for the needs of expectant mothers.', basePrice: 8000, duration: 60, categoryId: 'cat1', category: { name: 'Massage' } },
  { id: 'tr5', name: 'Classic Facial', description: 'Deep cleanse, exfoliation, and targeted treatment tailored to your skin type.', basePrice: 6500, duration: 60, categoryId: 'cat2', category: { name: 'Facials' } },
  { id: 'tr6', name: 'Anti-Aging Facial', description: 'Advanced lifting and firming treatment using premium peptide and hyaluronic serums.', basePrice: 9500, duration: 75, categoryId: 'cat2', category: { name: 'Facials' } },
  { id: 'tr7', name: 'LED Light Therapy', description: 'Non-invasive light therapy to boost collagen production and reduce inflammation.', basePrice: 5500, duration: 45, categoryId: 'cat2', category: { name: 'Facials' } },
  { id: 'tr8', name: 'Microdermabrasion', description: 'Crystal exfoliation to resurface and brighten the complexion, reducing fine lines.', basePrice: 8500, duration: 60, categoryId: 'cat2', category: { name: 'Facials' } },
  { id: 'tr9', name: 'Body Wrap', description: 'Detoxifying mineral wrap to nourish, firm, and deeply hydrate the skin.', basePrice: 9500, duration: 90, categoryId: 'cat3', category: { name: 'Body Treatments' } },
  { id: 'tr10', name: 'Full Body Exfoliation', description: 'Head-to-toe scrub to buff away dead skin cells and restore a natural glow.', basePrice: 7500, duration: 60, categoryId: 'cat3', category: { name: 'Body Treatments' } },
  { id: 'tr11', name: 'Back Treatment', description: 'Targeted deep cleanse, exfoliation, and mask for the back and shoulders.', basePrice: 5500, duration: 45, categoryId: 'cat3', category: { name: 'Body Treatments' } },
  { id: 'tr12', name: 'Classic Manicure', description: 'Shape, cuticle care, and polish for beautifully groomed hands.', basePrice: 3500, duration: 45, categoryId: 'cat4', category: { name: 'Nails' } },
  { id: 'tr13', name: 'Gel Manicure', description: 'Long-lasting gel colour for chip-free, glossy nails for up to three weeks.', basePrice: 4500, duration: 60, categoryId: 'cat4', category: { name: 'Nails' } },
  { id: 'tr14', name: 'Classic Pedicure', description: 'Foot soak, exfoliation, nail care, massage, and polish for beautiful feet.', basePrice: 4500, duration: 60, categoryId: 'cat4', category: { name: 'Nails' } },
  { id: 'tr15', name: 'Gel Pedicure', description: 'Long-lasting gel treatment for stunning, enduring results on your feet.', basePrice: 5500, duration: 75, categoryId: 'cat4', category: { name: 'Nails' } },
]

// ── Appointments ─────────────────────────────────────────────────────────────

export const mockAppointments: MockAppointment[] = [
  { id: 'ap1', startTime: new Date('2026-05-05T09:00:00'), endTime: new Date('2026-05-05T10:00:00'), status: 'CONFIRMED', totalPrice: 7500, depositPaid: true, notes: null, client: { id: 'c1', firstName: 'Emma', lastName: 'Thompson' }, therapist: { firstName: 'Natalie', lastName: 'Stone' }, treatment: { name: 'Swedish Massage', duration: 60 } },
  { id: 'ap2', startTime: new Date('2026-05-05T10:30:00'), endTime: new Date('2026-05-05T12:00:00'), status: 'CONFIRMED', totalPrice: 11000, depositPaid: true, notes: 'Prefers light pressure on lower back', client: { id: 'c3', firstName: 'Amelia', lastName: 'Harrison' }, therapist: { firstName: 'Natalie', lastName: 'Stone' }, treatment: { name: 'Hot Stone Massage', duration: 90 } },
  { id: 'ap3', startTime: new Date('2026-05-05T11:00:00'), endTime: new Date('2026-05-05T12:15:00'), status: 'PENDING', totalPrice: 9500, depositPaid: false, notes: null, client: { id: 'c7', firstName: 'Mia', lastName: 'Johnson' }, therapist: { firstName: 'Chloe', lastName: 'Rivers' }, treatment: { name: 'Anti-Aging Facial', duration: 75 } },
  { id: 'ap4', startTime: new Date('2026-05-05T14:00:00'), endTime: new Date('2026-05-05T15:00:00'), status: 'CONFIRMED', totalPrice: 4500, depositPaid: true, notes: null, client: { id: 'c9', firstName: 'Grace', lastName: 'Taylor' }, therapist: { firstName: 'Maya', lastName: 'Bloom' }, treatment: { name: 'Gel Manicure', duration: 60 } },
  { id: 'ap5', startTime: new Date('2026-05-05T15:30:00'), endTime: new Date('2026-05-05T16:30:00'), status: 'CONFIRMED', totalPrice: 8500, depositPaid: true, notes: null, client: { id: 'c12', firstName: 'Zara', lastName: 'Patel' }, therapist: { firstName: 'Chloe', lastName: 'Rivers' }, treatment: { name: 'Microdermabrasion', duration: 60 } },
  { id: 'ap6', startTime: new Date('2026-05-04T09:30:00'), endTime: new Date('2026-05-04T11:00:00'), status: 'COMPLETED', totalPrice: 9500, depositPaid: true, notes: null, client: { id: 'c2', firstName: 'Sophie', lastName: 'Clarke' }, therapist: { firstName: 'Rosa', lastName: 'Kim' }, treatment: { name: 'Body Wrap', duration: 90 } },
  { id: 'ap7', startTime: new Date('2026-05-04T11:30:00'), endTime: new Date('2026-05-04T12:30:00'), status: 'COMPLETED', totalPrice: 7500, depositPaid: true, notes: null, client: { id: 'c10', firstName: 'Lily', lastName: 'Anderson' }, therapist: { firstName: 'Natalie', lastName: 'Stone' }, treatment: { name: 'Swedish Massage', duration: 60 } },
  { id: 'ap8', startTime: new Date('2026-05-04T14:00:00'), endTime: new Date('2026-05-04T14:45:00'), status: 'NO_SHOW', totalPrice: 5500, depositPaid: true, notes: null, client: { id: 'c6', firstName: 'Charlotte', lastName: 'Davis' }, therapist: { firstName: 'Maya', lastName: 'Bloom' }, treatment: { name: 'Back Treatment', duration: 45 } },
  { id: 'ap9', startTime: new Date('2026-05-03T10:00:00'), endTime: new Date('2026-05-03T11:00:00'), status: 'COMPLETED', totalPrice: 6500, depositPaid: true, notes: null, client: { id: 'c5', firstName: 'Isabella', lastName: 'Wright' }, therapist: { firstName: 'Chloe', lastName: 'Rivers' }, treatment: { name: 'Classic Facial', duration: 60 } },
  { id: 'ap10', startTime: new Date('2026-05-03T12:00:00'), endTime: new Date('2026-05-03T13:00:00'), status: 'CANCELLED', totalPrice: 8500, depositPaid: false, notes: 'Client cancelled 2 hours prior', client: { id: 'c4', firstName: 'Olivia', lastName: 'Bennett' }, therapist: { firstName: 'Natalie', lastName: 'Stone' }, treatment: { name: 'Deep Tissue Massage', duration: 60 } },
  { id: 'ap11', startTime: new Date('2026-05-03T14:00:00'), endTime: new Date('2026-05-03T15:15:00'), status: 'COMPLETED', totalPrice: 5500, depositPaid: true, notes: null, client: { id: 'c8', firstName: 'Ava', lastName: 'Wilson' }, therapist: { firstName: 'Maya', lastName: 'Bloom' }, treatment: { name: 'Gel Pedicure', duration: 75 } },
  { id: 'ap12', startTime: new Date('2026-05-02T09:00:00'), endTime: new Date('2026-05-02T10:30:00'), status: 'COMPLETED', totalPrice: 11000, depositPaid: true, notes: null, client: { id: 'c12', firstName: 'Zara', lastName: 'Patel' }, therapist: { firstName: 'Natalie', lastName: 'Stone' }, treatment: { name: 'Hot Stone Massage', duration: 90 } },
  { id: 'ap13', startTime: new Date('2026-05-02T11:00:00'), endTime: new Date('2026-05-02T12:00:00'), status: 'COMPLETED', totalPrice: 4500, depositPaid: true, notes: null, client: { id: 'c2', firstName: 'Sophie', lastName: 'Clarke' }, therapist: { firstName: 'Maya', lastName: 'Bloom' }, treatment: { name: 'Classic Pedicure', duration: 60 } },
  { id: 'ap14', startTime: new Date('2026-05-06T10:00:00'), endTime: new Date('2026-05-06T11:00:00'), status: 'CONFIRMED', totalPrice: 8000, depositPaid: true, notes: 'Second trimester, extra pillows required', client: { id: 'c11', firstName: 'Freya', lastName: 'Martinez' }, therapist: { firstName: 'Rosa', lastName: 'Kim' }, treatment: { name: 'Pregnancy Massage', duration: 60 } },
  { id: 'ap15', startTime: new Date('2026-05-06T14:00:00'), endTime: new Date('2026-05-06T15:00:00'), status: 'PENDING', totalPrice: 6500, depositPaid: false, notes: null, client: { id: 'c1', firstName: 'Emma', lastName: 'Thompson' }, therapist: { firstName: 'Chloe', lastName: 'Rivers' }, treatment: { name: 'Classic Facial', duration: 60 } },
  { id: 'ap16', startTime: new Date('2026-05-07T09:30:00'), endTime: new Date('2026-05-07T10:30:00'), status: 'CONFIRMED', totalPrice: 8500, depositPaid: true, notes: null, client: { id: 'c3', firstName: 'Amelia', lastName: 'Harrison' }, therapist: { firstName: 'Natalie', lastName: 'Stone' }, treatment: { name: 'Deep Tissue Massage', duration: 60 } },
  { id: 'ap17', startTime: new Date('2026-05-07T11:00:00'), endTime: new Date('2026-05-07T12:15:00'), status: 'CONFIRMED', totalPrice: 9500, depositPaid: true, notes: null, client: { id: 'c7', firstName: 'Mia', lastName: 'Johnson' }, therapist: { firstName: 'Chloe', lastName: 'Rivers' }, treatment: { name: 'Anti-Aging Facial', duration: 75 } },
  { id: 'ap18', startTime: new Date('2026-05-08T10:00:00'), endTime: new Date('2026-05-08T11:30:00'), status: 'PENDING', totalPrice: 9500, depositPaid: false, notes: null, client: { id: 'c4', firstName: 'Olivia', lastName: 'Bennett' }, therapist: { firstName: 'Rosa', lastName: 'Kim' }, treatment: { name: 'Body Wrap', duration: 90 } },
  { id: 'ap19', startTime: new Date('2026-05-09T13:00:00'), endTime: new Date('2026-05-09T14:00:00'), status: 'CONFIRMED', totalPrice: 4500, depositPaid: true, notes: null, client: { id: 'c9', firstName: 'Grace', lastName: 'Taylor' }, therapist: { firstName: 'Maya', lastName: 'Bloom' }, treatment: { name: 'Classic Pedicure', duration: 60 } },
  { id: 'ap20', startTime: new Date('2026-05-10T15:00:00'), endTime: new Date('2026-05-10T16:00:00'), status: 'CONFIRMED', totalPrice: 7500, depositPaid: true, notes: null, client: { id: 'c10', firstName: 'Lily', lastName: 'Anderson' }, therapist: { firstName: 'Natalie', lastName: 'Stone' }, treatment: { name: 'Swedish Massage', duration: 60 } },
]

// ── Payments ─────────────────────────────────────────────────────────────────

export const mockPayments: MockPayment[] = [
  { id: 'py1', amount: 9500, status: 'SUCCEEDED', method: 'CARD', createdAt: new Date('2026-05-04T11:45:00'), client: { firstName: 'Sophie', lastName: 'Clarke' }, treatment: { name: 'Body Wrap' } },
  { id: 'py2', amount: 7500, status: 'SUCCEEDED', method: 'CARD', createdAt: new Date('2026-05-04T12:45:00'), client: { firstName: 'Lily', lastName: 'Anderson' }, treatment: { name: 'Swedish Massage' } },
  { id: 'py3', amount: 5500, status: 'SUCCEEDED', method: 'CASH', createdAt: new Date('2026-05-04T14:50:00'), client: { firstName: 'Charlotte', lastName: 'Davis' }, treatment: { name: 'Back Treatment' } },
  { id: 'py4', amount: 6500, status: 'SUCCEEDED', method: 'CARD', createdAt: new Date('2026-05-03T11:15:00'), client: { firstName: 'Isabella', lastName: 'Wright' }, treatment: { name: 'Classic Facial' } },
  { id: 'py5', amount: 5500, status: 'SUCCEEDED', method: 'CARD', createdAt: new Date('2026-05-03T15:20:00'), client: { firstName: 'Ava', lastName: 'Wilson' }, treatment: { name: 'Gel Pedicure' } },
  { id: 'py6', amount: 11000, status: 'SUCCEEDED', method: 'CARD', createdAt: new Date('2026-05-02T10:35:00'), client: { firstName: 'Zara', lastName: 'Patel' }, treatment: { name: 'Hot Stone Massage' } },
  { id: 'py7', amount: 4500, status: 'SUCCEEDED', method: 'CASH', createdAt: new Date('2026-05-02T12:05:00'), client: { firstName: 'Sophie', lastName: 'Clarke' }, treatment: { name: 'Classic Pedicure' } },
  { id: 'py8', amount: 7500, status: 'PENDING', method: 'CARD', createdAt: new Date('2026-05-05T08:00:00'), client: { firstName: 'Emma', lastName: 'Thompson' }, treatment: { name: 'Swedish Massage' } },
  { id: 'py9', amount: 11000, status: 'PENDING', method: 'CARD', createdAt: new Date('2026-05-05T09:00:00'), client: { firstName: 'Amelia', lastName: 'Harrison' }, treatment: { name: 'Hot Stone Massage' } },
  { id: 'py10', amount: 9500, status: 'PENDING', method: 'CARD', createdAt: new Date('2026-05-05T10:00:00'), client: { firstName: 'Mia', lastName: 'Johnson' }, treatment: { name: 'Anti-Aging Facial' } },
  { id: 'py11', amount: 8500, status: 'FAILED', method: 'CARD', createdAt: new Date('2026-05-03T12:05:00'), client: { firstName: 'Olivia', lastName: 'Bennett' }, treatment: { name: 'Deep Tissue Massage' } },
  { id: 'py12', amount: 9500, status: 'SUCCEEDED', method: 'VOUCHER', createdAt: new Date('2026-04-30T14:20:00'), client: { firstName: 'Zara', lastName: 'Patel' }, treatment: { name: 'Anti-Aging Facial' } },
  { id: 'py13', amount: 8500, status: 'SUCCEEDED', method: 'CARD', createdAt: new Date('2026-04-29T11:00:00'), client: { firstName: 'Mia', lastName: 'Johnson' }, treatment: { name: 'Microdermabrasion' } },
  { id: 'py14', amount: 7500, status: 'REFUNDED', method: 'CARD', createdAt: new Date('2026-04-28T09:30:00'), client: { firstName: 'Emma', lastName: 'Thompson' }, treatment: { name: 'Swedish Massage' } },
  { id: 'py15', amount: 6500, status: 'SUCCEEDED', method: 'CARD', createdAt: new Date('2026-04-27T15:00:00'), client: { firstName: 'Grace', lastName: 'Taylor' }, treatment: { name: 'Classic Facial' } },
]

// ── Campaigns ────────────────────────────────────────────────────────────────

export const mockCampaigns: MockCampaign[] = [
  { id: 'cm1', name: 'Summer Glow Promotion', type: 'EMAIL', status: 'SENT', subject: 'Your Summer Glow Awaits ☀️', body: 'Introducing our exclusive summer treatments...', sentAt: new Date('2026-04-15'), recipientCount: 248, openRate: 42.3, clickRate: 18.7, createdAt: new Date('2026-04-10') },
  { id: 'cm2', name: 'VIP Loyalty Rewards', type: 'SMS', status: 'DRAFT', subject: 'Exclusive VIP Member Offer', body: 'As a VIP member, enjoy 20% off your next visit...', sentAt: null, recipientCount: 0, openRate: null, clickRate: null, createdAt: new Date('2026-05-01') },
  { id: 'cm3', name: 'New Treatment Launch', type: 'EMAIL', status: 'SENT', subject: 'Introducing LED Light Therapy ✨', body: 'We are thrilled to announce our new LED Light Therapy treatment...', sentAt: new Date('2026-03-01'), recipientCount: 312, openRate: 38.5, clickRate: 22.1, createdAt: new Date('2026-02-25') },
  { id: 'cm4', name: 'Refer a Friend', type: 'EMAIL', status: 'SCHEDULED', subject: 'Share the Antigravity Experience 🌿', body: 'Refer a friend and earn 50 bonus loyalty points...', sentAt: null, recipientCount: 248, openRate: null, clickRate: null, createdAt: new Date('2026-04-28') },
]

// ── Audit Logs ───────────────────────────────────────────────────────────────

export const mockAuditLogs: MockAuditLog[] = [
  { id: 'al1', action: 'CREATED', entityType: 'APPOINTMENT', createdAt: new Date('2026-05-05T08:30:00'), admin: { firstName: 'Sarah', lastName: 'Williams' } },
  { id: 'al2', action: 'UPDATED', entityType: 'CLIENT', createdAt: new Date('2026-05-05T07:45:00'), admin: { firstName: 'James', lastName: 'Chen' } },
  { id: 'al3', action: 'CANCELLED', entityType: 'APPOINTMENT', createdAt: new Date('2026-05-04T16:20:00'), admin: { firstName: 'Priya', lastName: 'Sharma' } },
  { id: 'al4', action: 'CREATED', entityType: 'PAYMENT', createdAt: new Date('2026-05-04T15:30:00'), admin: { firstName: 'Sarah', lastName: 'Williams' } },
  { id: 'al5', action: 'UPDATED', entityType: 'TREATMENT', createdAt: new Date('2026-05-03T11:00:00'), admin: { firstName: 'James', lastName: 'Chen' } },
]

// ── Derived Stats ─────────────────────────────────────────────────────────────

export function getDashboardStats() {
  const now = new Date()
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0)
  const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999)

  const totalClients = mockClients.length
  const todayAppointments = mockAppointments.filter(
    (a) => a.startTime >= startOfDay && a.startTime <= endOfDay,
  ).length
  const pendingPayments = mockPayments.filter((p) => p.status === 'PENDING').length
  const totalRevenue = mockPayments
    .filter((p) => p.status === 'SUCCEEDED')
    .reduce((sum, p) => sum + p.amount, 0)

  return { totalClients, todayAppointments, pendingPayments, totalRevenue }
}
