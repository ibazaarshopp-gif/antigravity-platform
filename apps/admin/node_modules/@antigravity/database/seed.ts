import {
  PrismaClient,
  AppointmentStatus,
  PaymentStatus,
  PaymentMethod,
  VoucherStatus,
  LoyaltyType,
  AdminRole,
  CampaignType,
  CampaignStatus,
  PromotionType,
  TimeBlockType,
  Gender,
} from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Antigravity Spa database...')

  // ── Cleanup (reverse dependency order) ───────────────────────────────────
  await prisma.auditLog.deleteMany({})
  await prisma.review.deleteMany({})
  await prisma.loyaltyTransaction.deleteMany({})
  await prisma.payment.deleteMany({})
  await prisma.giftVoucher.deleteMany({})
  await prisma.appointment.deleteMany({})
  await prisma.timeBlock.deleteMany({})
  await prisma.therapistSkill.deleteMany({})
  await prisma.promotion.deleteMany({})
  await prisma.campaign.deleteMany({})
  await prisma.treatmentOption.deleteMany({})
  await prisma.treatment.deleteMany({})
  await prisma.treatmentCategory.deleteMany({})
  await prisma.therapist.deleteMany({})
  await prisma.adminUser.deleteMany({})
  await prisma.client.deleteMany({})
  console.log('  ✓ Cleared existing data')

  // ── Treatment Categories ──────────────────────────────────────────────────
  const [facials, massage, body, nails, wellness] = await Promise.all([
    prisma.treatmentCategory.create({
      data: {
        name: 'Facials',
        slug: 'facials',
        description: 'Bespoke facial treatments using luxury skincare to restore radiance and balance.',
        sortOrder: 1,
      },
    }),
    prisma.treatmentCategory.create({
      data: {
        name: 'Massage Therapy',
        slug: 'massage-therapy',
        description: 'Therapeutic massage rituals that melt tension and restore harmony to body and mind.',
        sortOrder: 2,
      },
    }),
    prisma.treatmentCategory.create({
      data: {
        name: 'Body Treatments',
        slug: 'body-treatments',
        description: 'Indulgent body rituals combining exfoliation, wraps, and targeted therapies.',
        sortOrder: 3,
      },
    }),
    prisma.treatmentCategory.create({
      data: {
        name: 'Nail Care',
        slug: 'nail-care',
        description: 'Precision nail artistry and restorative hand and foot treatments.',
        sortOrder: 4,
      },
    }),
    prisma.treatmentCategory.create({
      data: {
        name: 'Wellness & Mindfulness',
        slug: 'wellness-mindfulness',
        description: 'Holistic experiences designed to quieten the mind and nourish the soul.',
        sortOrder: 5,
      },
    }),
  ])
  console.log('  ✓ Categories')

  // ── Treatments ────────────────────────────────────────────────────────────
  const [
    signatureFacial,
    deepCleanse,
    ageDefying,
    swedishMassage,
    hotStone,
    aromatherapy,
    roseGoldExfol,
    seaweedWrap,
    sageMineral,
    luxManicure,
    gelPedicure,
    soundBath,
    couplesRetreat,
  ] = await Promise.all([
    // Facials
    prisma.treatment.create({
      data: {
        categoryId: facials.id,
        name: 'Antigravity Signature Facial',
        slug: 'antigravity-signature-facial',
        shortDesc: 'Our iconic ritual for luminous, lifted skin.',
        description:
          'A bespoke facial designed to lift, firm, and illuminate. We combine advanced massage techniques with our signature gold-infused serums to address your skin\'s unique needs, leaving you visibly radiant.',
        basePrice: 145,
        baseDuration: 75,
        isFeatured: true,
        sortOrder: 1,
        options: {
          create: [
            { name: '75 min', duration: 75, price: 145, sortOrder: 1 },
            { name: '90 min with Advanced Serum Infusion', duration: 90, price: 175, sortOrder: 2 },
          ],
        },
      },
    }),
    prisma.treatment.create({
      data: {
        categoryId: facials.id,
        name: 'Luminosity Deep Cleanse Facial',
        slug: 'luminosity-deep-cleanse-facial',
        shortDesc: 'A thorough cleanse for a clearer, brighter complexion.',
        description:
          'Perfect for congested or dull skin, this deep-cleansing facial uses gentle steam, enzyme exfoliation, and extraction to purify pores and restore a healthy glow.',
        basePrice: 95,
        baseDuration: 60,
        sortOrder: 2,
        options: {
          create: [
            { name: '60 min', duration: 60, price: 95, sortOrder: 1 },
          ],
        },
      },
    }),
    prisma.treatment.create({
      data: {
        categoryId: facials.id,
        name: 'Age-Defying Radiance Treatment',
        slug: 'age-defying-radiance-treatment',
        shortDesc: 'Targeted anti-ageing for visibly youthful skin.',
        description:
          'Harnessing peptide-rich formulations and advanced lifting massage, this treatment targets fine lines, loss of elasticity, and uneven tone for a genuinely transformative result.',
        basePrice: 175,
        baseDuration: 90,
        isFeatured: true,
        sortOrder: 3,
        options: {
          create: [
            { name: '90 min', duration: 90, price: 175, sortOrder: 1 },
            { name: '120 min Intensive Programme', duration: 120, price: 225, sortOrder: 2 },
          ],
        },
      },
    }),

    // Massage
    prisma.treatment.create({
      data: {
        categoryId: massage.id,
        name: 'Swedish Relaxation Massage',
        slug: 'swedish-relaxation-massage',
        shortDesc: 'Classic full-body relaxation.',
        description:
          'Long, flowing strokes ease muscle tension and calm the nervous system. The ideal introduction to massage, or a trusted favourite for deep relaxation.',
        basePrice: 85,
        baseDuration: 60,
        sortOrder: 1,
        options: {
          create: [
            { name: '60 min', duration: 60, price: 85, sortOrder: 1 },
            { name: '90 min', duration: 90, price: 115, sortOrder: 2 },
          ],
        },
      },
    }),
    prisma.treatment.create({
      data: {
        categoryId: massage.id,
        name: 'Hot Stone Ritual',
        slug: 'hot-stone-ritual',
        shortDesc: 'Warmed basalt stones melt deep tension.',
        description:
          'Smooth, heated basalt stones are used alongside therapeutic massage to release deep-seated muscular tension, improve circulation, and induce profound relaxation.',
        basePrice: 125,
        baseDuration: 90,
        isFeatured: true,
        sortOrder: 2,
        options: {
          create: [
            { name: '90 min', duration: 90, price: 125, sortOrder: 1 },
          ],
        },
      },
    }),
    prisma.treatment.create({
      data: {
        categoryId: massage.id,
        name: 'Aromatherapy Journey',
        slug: 'aromatherapy-journey',
        shortDesc: 'Personalised essential oil blend for mind and body.',
        description:
          'Your therapist selects an essential oil blend tailored to your mood and physical needs. This deeply sensory massage addresses both the body and the mind.',
        basePrice: 105,
        baseDuration: 75,
        sortOrder: 3,
        options: {
          create: [
            { name: '75 min', duration: 75, price: 105, sortOrder: 1 },
            { name: '90 min', duration: 90, price: 130, sortOrder: 2 },
          ],
        },
      },
    }),

    // Body
    prisma.treatment.create({
      data: {
        categoryId: body.id,
        name: 'Rose & Gold Exfoliation Ritual',
        slug: 'rose-gold-exfoliation-ritual',
        shortDesc: 'Luminous skin from head to toe.',
        description:
          'A luxurious full-body exfoliation using our signature rose and 24k gold salt scrub, followed by a nourishing body oil application to leave skin silky, radiant, and deeply hydrated.',
        basePrice: 95,
        baseDuration: 60,
        isFeatured: true,
        sortOrder: 1,
        options: {
          create: [
            { name: '60 min', duration: 60, price: 95, sortOrder: 1 },
          ],
        },
      },
    }),
    prisma.treatment.create({
      data: {
        categoryId: body.id,
        name: 'Seaweed Detox Wrap',
        slug: 'seaweed-detox-wrap',
        shortDesc: 'Purifying marine wrap to remineralise the skin.',
        description:
          'Rich in minerals and antioxidants, this warm seaweed wrap draws out impurities, firms the skin, and boosts circulation. A powerful treatment for sluggish or stressed skin.',
        basePrice: 115,
        baseDuration: 75,
        sortOrder: 2,
        options: {
          create: [
            { name: '75 min', duration: 75, price: 115, sortOrder: 1 },
          ],
        },
      },
    }),
    prisma.treatment.create({
      data: {
        categoryId: body.id,
        name: 'Sage & Mineral Envelopment',
        slug: 'sage-mineral-envelopment',
        shortDesc: 'Grounding mineral body treatment with sage.',
        description:
          'A deeply grounding body treatment using mineral-rich mud and sage botanical extracts. Detoxifies, hydrates, and leaves skin supple and soothed.',
        basePrice: 135,
        baseDuration: 90,
        sortOrder: 3,
        options: {
          create: [
            { name: '90 min', duration: 90, price: 135, sortOrder: 1 },
          ],
        },
      },
    }),

    // Nails
    prisma.treatment.create({
      data: {
        categoryId: nails.id,
        name: 'Luxury Spa Manicure',
        slug: 'luxury-spa-manicure',
        shortDesc: 'Restorative hand and nail treatment with polish.',
        description:
          'A complete hand ritual: cuticle care, shaping, paraffin mask, hand massage, and your choice of regular or long-wear polish.',
        basePrice: 45,
        baseDuration: 45,
        sortOrder: 1,
        options: {
          create: [
            { name: 'Regular Polish', duration: 45, price: 45, sortOrder: 1 },
            { name: 'Gel Polish', duration: 60, price: 58, sortOrder: 2 },
          ],
        },
      },
    }),
    prisma.treatment.create({
      data: {
        categoryId: nails.id,
        name: 'Luxury Gel Pedicure',
        slug: 'luxury-gel-pedicure',
        shortDesc: 'Reviving foot and nail treatment with gel finish.',
        description:
          'Soak, exfoliation, callus treatment, foot massage, and gel polish application for feet that look and feel transformed.',
        basePrice: 65,
        baseDuration: 60,
        sortOrder: 2,
        options: {
          create: [
            { name: '60 min', duration: 60, price: 65, sortOrder: 1 },
            { name: '75 min Intensive', duration: 75, price: 80, sortOrder: 2 },
          ],
        },
      },
    }),

    // Wellness
    prisma.treatment.create({
      data: {
        categoryId: wellness.id,
        name: 'Sound Bath & Meditation',
        slug: 'sound-bath-meditation',
        shortDesc: 'Himalayan singing bowls for deep mental rest.',
        description:
          'Lie back and be enveloped in resonant sound waves produced by Himalayan singing bowls. Profoundly calming for an overstimulated nervous system.',
        basePrice: 65,
        baseDuration: 45,
        sortOrder: 1,
        options: {
          create: [
            { name: '45 min', duration: 45, price: 65, sortOrder: 1 },
            { name: '60 min Extended', duration: 60, price: 80, sortOrder: 2 },
          ],
        },
      },
    }),
    prisma.treatment.create({
      data: {
        categoryId: wellness.id,
        name: 'Couples Sanctuary Retreat',
        slug: 'couples-sanctuary-retreat',
        shortDesc: 'A shared luxury spa journey for two.',
        description:
          'Share a bespoke spa journey with your partner. Includes side-by-side aromatherapy massage, a shared facial, and a post-treatment champagne and canapé experience.',
        basePrice: 280,
        baseDuration: 120,
        isFeatured: true,
        sortOrder: 2,
        options: {
          create: [
            { name: '120 min', duration: 120, price: 280, sortOrder: 1 },
          ],
        },
      },
    }),
  ])
  console.log('  ✓ Treatments & options')

  // ── Therapists ────────────────────────────────────────────────────────────
  const workingHoursMF = {
    monday:    { open: '09:00', close: '18:00' },
    tuesday:   { open: '09:00', close: '18:00' },
    wednesday: { open: '09:00', close: '18:00' },
    thursday:  { open: '09:00', close: '18:00' },
    friday:    { open: '09:00', close: '18:00' },
    saturday:  null,
    sunday:    null,
  }

  const [sophie, amara, mei, james] = await Promise.all([
    prisma.therapist.create({
      data: {
        email: 'sophie@antigravityspa.com',
        phone: '+44 7700 900001',
        firstName: 'Sophie',
        lastName: 'Laurent',
        bio: 'Sophie is our lead facial therapist with 12 years of experience. Trained in Paris and London, she specialises in advanced facial techniques and holds certifications in lymphatic drainage and electro-stimulation therapies.',
        isActive: true,
        workingHours: {
          monday:    { open: '09:00', close: '18:00' },
          tuesday:   { open: '09:00', close: '18:00' },
          wednesday: { open: '09:00', close: '18:00' },
          thursday:  { open: '09:00', close: '18:00' },
          friday:    { open: '09:00', close: '17:00' },
          saturday:  { open: '10:00', close: '16:00' },
          sunday:    null,
        },
      },
    }),
    prisma.therapist.create({
      data: {
        email: 'amara@antigravityspa.com',
        phone: '+44 7700 900002',
        firstName: 'Amara',
        lastName: 'Okafor',
        bio: 'Amara is a certified massage therapist with a background in sports rehabilitation. Her intuitive touch and deep anatomical knowledge make her our most sought-after massage specialist.',
        isActive: true,
        workingHours: {
          monday:    null,
          tuesday:   { open: '10:00', close: '19:00' },
          wednesday: { open: '10:00', close: '19:00' },
          thursday:  { open: '10:00', close: '19:00' },
          friday:    { open: '10:00', close: '19:00' },
          saturday:  { open: '09:00', close: '17:00' },
          sunday:    { open: '10:00', close: '15:00' },
        },
      },
    }),
    prisma.therapist.create({
      data: {
        email: 'mei@antigravityspa.com',
        phone: '+44 7700 900003',
        firstName: 'Mei',
        lastName: 'Lin',
        bio: 'Mei combines traditional Eastern wellness practices with contemporary techniques. A certified sound healer and precision nail artist, she brings a uniquely holistic perspective to every treatment.',
        isActive: true,
        workingHours: {
          monday:    null,
          tuesday:   null,
          wednesday: { open: '09:00', close: '17:00' },
          thursday:  { open: '09:00', close: '17:00' },
          friday:    { open: '09:00', close: '17:00' },
          saturday:  { open: '09:00', close: '17:00' },
          sunday:    { open: '10:00', close: '16:00' },
        },
      },
    }),
    prisma.therapist.create({
      data: {
        email: 'james@antigravityspa.com',
        phone: '+44 7700 900004',
        firstName: 'James',
        lastName: 'Hartley',
        bio: 'James brings a therapeutic and results-driven approach to every treatment. With a background in physiotherapy and 8 years of spa experience, he excels in advanced massage and targeted body therapies.',
        isActive: true,
        workingHours: workingHoursMF,
      },
    }),
  ])
  console.log('  ✓ Therapists')

  // ── Therapist Skills ──────────────────────────────────────────────────────
  await prisma.therapistSkill.createMany({
    data: [
      // Sophie — Facials & Body
      { therapistId: sophie.id, treatmentId: signatureFacial.id, certified: true, certifiedAt: new Date('2018-03-15') },
      { therapistId: sophie.id, treatmentId: deepCleanse.id,     certified: true, certifiedAt: new Date('2016-06-01') },
      { therapistId: sophie.id, treatmentId: ageDefying.id,      certified: true, certifiedAt: new Date('2020-09-10') },
      { therapistId: sophie.id, treatmentId: roseGoldExfol.id,   certified: true, certifiedAt: new Date('2019-01-20') },
      { therapistId: sophie.id, treatmentId: seaweedWrap.id,     certified: false },

      // Amara — Massage
      { therapistId: amara.id, treatmentId: swedishMassage.id,  certified: true, certifiedAt: new Date('2017-04-12') },
      { therapistId: amara.id, treatmentId: hotStone.id,        certified: true, certifiedAt: new Date('2018-11-05') },
      { therapistId: amara.id, treatmentId: aromatherapy.id,    certified: true, certifiedAt: new Date('2019-07-22') },
      { therapistId: amara.id, treatmentId: sageMineral.id,     certified: false },

      // Mei — Wellness & Nails
      { therapistId: mei.id, treatmentId: soundBath.id,    certified: true, certifiedAt: new Date('2021-02-28') },
      { therapistId: mei.id, treatmentId: luxManicure.id,  certified: true, certifiedAt: new Date('2019-05-14') },
      { therapistId: mei.id, treatmentId: gelPedicure.id,  certified: true, certifiedAt: new Date('2019-05-14') },
      { therapistId: mei.id, treatmentId: sageMineral.id,  certified: true, certifiedAt: new Date('2022-03-01') },

      // James — Massage & Facials
      { therapistId: james.id, treatmentId: swedishMassage.id,  certified: true, certifiedAt: new Date('2016-09-01') },
      { therapistId: james.id, treatmentId: aromatherapy.id,    certified: true, certifiedAt: new Date('2017-03-15') },
      { therapistId: james.id, treatmentId: hotStone.id,        certified: true, certifiedAt: new Date('2018-08-20') },
      { therapistId: james.id, treatmentId: signatureFacial.id, certified: false },
      { therapistId: james.id, treatmentId: seaweedWrap.id,     certified: true, certifiedAt: new Date('2020-01-10') },
      { therapistId: james.id, treatmentId: couplesRetreat.id,  certified: true, certifiedAt: new Date('2020-06-01') },
      { therapistId: amara.id, treatmentId: couplesRetreat.id,  certified: true, certifiedAt: new Date('2020-06-01') },
    ],
  })
  console.log('  ✓ Therapist skills')

  // ── Clients ───────────────────────────────────────────────────────────────
  const [emma, charlotte, olivia, noah, isabella, liam] = await Promise.all([
    prisma.client.create({
      data: {
        email: 'emma.williams@email.com',
        phone: '+44 7700 900100',
        firstName: 'Emma',
        lastName: 'Williams',
        dateOfBirth: new Date('1990-03-14'),
        gender: Gender.FEMALE,
        marketingConsent: true,
        loyaltyPoints: 290,
        notes: 'Prefers Sophie for facials. Sensitive skin — avoid fragrance-heavy products.',
      },
    }),
    prisma.client.create({
      data: {
        email: 'charlotte.davies@email.com',
        phone: '+44 7700 900101',
        firstName: 'Charlotte',
        lastName: 'Davies',
        dateOfBirth: new Date('1985-07-22'),
        gender: Gender.FEMALE,
        marketingConsent: true,
        loyaltyPoints: 145,
      },
    }),
    prisma.client.create({
      data: {
        email: 'olivia.johnson@email.com',
        phone: '+44 7700 900102',
        firstName: 'Olivia',
        lastName: 'Johnson',
        dateOfBirth: new Date('1995-11-08'),
        gender: Gender.FEMALE,
        marketingConsent: false,
        loyaltyPoints: 60,
      },
    }),
    prisma.client.create({
      data: {
        email: 'noah.thompson@email.com',
        phone: '+44 7700 900103',
        firstName: 'Noah',
        lastName: 'Thompson',
        dateOfBirth: new Date('1988-05-30'),
        gender: Gender.MALE,
        marketingConsent: true,
        loyaltyPoints: 80,
        notes: 'Prefers firm pressure for massage. Avoid lower back due to old injury.',
      },
    }),
    prisma.client.create({
      data: {
        email: 'isabella.martinez@email.com',
        phone: '+44 7700 900104',
        firstName: 'Isabella',
        lastName: 'Martinez',
        dateOfBirth: new Date('1992-09-17'),
        gender: Gender.FEMALE,
        marketingConsent: true,
        loyaltyPoints: 175,
      },
    }),
    prisma.client.create({
      data: {
        email: 'liam.chen@email.com',
        phone: '+44 7700 900105',
        firstName: 'Liam',
        lastName: 'Chen',
        dateOfBirth: new Date('1998-01-25'),
        gender: Gender.MALE,
        marketingConsent: false,
        loyaltyPoints: 20,
      },
    }),
  ])
  console.log('  ✓ Clients')

  // ── Admin Users ───────────────────────────────────────────────────────────
  const [superAdminHash, managerHash] = await Promise.all([
    bcrypt.hash('Admin@Antigravity2024!', 12),
    bcrypt.hash('Manager@Antigravity2024!', 12),
  ])

  const [superAdmin, manager] = await Promise.all([
    prisma.adminUser.create({
      data: {
        email: 'super@antigravityspa.com',
        firstName: 'Alexandra',
        lastName: 'Beaumont',
        role: AdminRole.SUPER_ADMIN,
        passwordHash: superAdminHash,
        isActive: true,
      },
    }),
    prisma.adminUser.create({
      data: {
        email: 'manager@antigravityspa.com',
        firstName: 'Marcus',
        lastName: 'Reid',
        role: AdminRole.MANAGER,
        passwordHash: managerHash,
        isActive: true,
      },
    }),
  ])
  console.log('  ✓ Admin users')

  // ── Campaign & Promotions ─────────────────────────────────────────────────
  const campaign = await prisma.campaign.create({
    data: {
      name: 'Spring Renewal 2026',
      description: 'Celebrate the new season with exclusive offers across our most-loved treatments.',
      type: CampaignType.MULTI_CHANNEL,
      status: CampaignStatus.ACTIVE,
      startDate: new Date('2026-04-01'),
      endDate: new Date('2026-06-30'),
    },
  })

  const [promoSpring, promoNewcomer] = await Promise.all([
    prisma.promotion.create({
      data: {
        campaignId: campaign.id,
        code: 'SPRING20',
        name: '20% Off Spring Treatments',
        description: '20% discount on selected facial and body treatments. Minimum spend £80.',
        type: PromotionType.PERCENTAGE,
        discountValue: 20,
        minSpend: 80,
        maxUses: 200,
        usesCount: 34,
        perClientLimit: 1,
        isActive: true,
        startDate: new Date('2026-04-01'),
        endDate: new Date('2026-06-30'),
        treatmentIds: [signatureFacial.id, ageDefying.id, roseGoldExfol.id, seaweedWrap.id],
      },
    }),
    prisma.promotion.create({
      data: {
        campaignId: campaign.id,
        code: 'WELCOME15',
        name: '£15 New Client Welcome',
        description: '£15 off your first treatment at Antigravity Spa.',
        type: PromotionType.FIXED_AMOUNT,
        discountValue: 15,
        minSpend: 60,
        maxUses: null,
        usesCount: 12,
        perClientLimit: 1,
        isActive: true,
        startDate: new Date('2026-01-01'),
        endDate: new Date('2026-12-31'),
        treatmentIds: [],
      },
    }),
  ])
  console.log('  ✓ Campaign & promotions')

  // ── Time Blocks ───────────────────────────────────────────────────────────
  await prisma.timeBlock.createMany({
    data: [
      {
        therapistId: sophie.id,
        startTime: new Date('2026-05-12T09:00:00Z'),
        endTime:   new Date('2026-05-16T18:00:00Z'),
        type: TimeBlockType.HOLIDAY,
        reason: 'Annual leave',
      },
      {
        therapistId: amara.id,
        startTime: new Date('2026-05-08T14:00:00Z'),
        endTime:   new Date('2026-05-08T17:00:00Z'),
        type: TimeBlockType.TRAINING,
        reason: 'Hot stone recertification',
      },
      {
        therapistId: mei.id,
        startTime: new Date('2026-05-07T09:00:00Z'),
        endTime:   new Date('2026-05-07T17:00:00Z'),
        type: TimeBlockType.PERSONAL,
        reason: 'Personal day',
      },
      {
        therapistId: james.id,
        startTime: new Date('2026-05-06T13:00:00Z'),
        endTime:   new Date('2026-05-06T14:00:00Z'),
        type: TimeBlockType.BREAK,
        reason: 'Lunch break',
      },
    ],
  })
  console.log('  ✓ Time blocks')

  // ── Appointments ──────────────────────────────────────────────────────────
  // Retrieve first options for convenience
  const signatureOpt90 = await prisma.treatmentOption.findFirst({
    where: { treatmentId: signatureFacial.id, duration: 90 },
  })
  const swedishOpt90 = await prisma.treatmentOption.findFirst({
    where: { treatmentId: swedishMassage.id, duration: 90 },
  })

  // Past completed appointments
  const appt1 = await prisma.appointment.create({
    data: {
      clientId:         emma.id,
      therapistId:      sophie.id,
      treatmentId:      signatureFacial.id,
      treatmentOptionId: signatureOpt90?.id,
      status:           AppointmentStatus.COMPLETED,
      startTime:        new Date('2026-04-15T10:00:00Z'),
      endTime:          new Date('2026-04-15T11:30:00Z'),
      durationMinutes:  90,
      price:            175,
      discountAmount:   35,
      totalAmount:      140,
      depositAmount:    35,
      depositPaid:      true,
      promotionId:      promoSpring.id,
      notes:            'Focus on lifting and firmness.',
      reminderSentAt:   new Date('2026-04-14T09:00:00Z'),
    },
  })

  const appt2 = await prisma.appointment.create({
    data: {
      clientId:         noah.id,
      therapistId:      amara.id,
      treatmentId:      swedishMassage.id,
      treatmentOptionId: swedishOpt90?.id,
      status:           AppointmentStatus.COMPLETED,
      startTime:        new Date('2026-04-22T14:00:00Z'),
      endTime:          new Date('2026-04-22T15:30:00Z'),
      durationMinutes:  90,
      price:            115,
      discountAmount:   0,
      totalAmount:      115,
      depositAmount:    25,
      depositPaid:      true,
      notes:            'Firm pressure. Avoid lower back.',
      reminderSentAt:   new Date('2026-04-21T09:00:00Z'),
    },
  })

  const appt3 = await prisma.appointment.create({
    data: {
      clientId:        charlotte.id,
      therapistId:     sophie.id,
      treatmentId:     ageDefying.id,
      status:          AppointmentStatus.COMPLETED,
      startTime:       new Date('2026-04-28T11:00:00Z'),
      endTime:         new Date('2026-04-28T12:30:00Z'),
      durationMinutes: 90,
      price:           175,
      discountAmount:  15,
      totalAmount:     160,
      depositAmount:   40,
      depositPaid:     true,
      promotionId:     promoNewcomer.id,
      reminderSentAt:  new Date('2026-04-27T09:00:00Z'),
    },
  })

  // Future confirmed appointments
  const appt4 = await prisma.appointment.create({
    data: {
      clientId:        isabella.id,
      therapistId:     amara.id,
      treatmentId:     hotStone.id,
      status:          AppointmentStatus.CONFIRMED,
      startTime:       new Date('2026-05-10T10:00:00Z'),
      endTime:         new Date('2026-05-10T11:30:00Z'),
      durationMinutes: 90,
      price:           125,
      discountAmount:  0,
      totalAmount:     125,
      depositAmount:   30,
      depositPaid:     true,
    },
  })

  const appt5 = await prisma.appointment.create({
    data: {
      clientId:        liam.id,
      therapistId:     mei.id,
      treatmentId:     soundBath.id,
      status:          AppointmentStatus.CONFIRMED,
      startTime:       new Date('2026-05-15T15:00:00Z'),
      endTime:         new Date('2026-05-15T16:00:00Z'),
      durationMinutes: 60,
      price:           80,
      discountAmount:  0,
      totalAmount:     80,
      depositAmount:   20,
      depositPaid:     false,
    },
  })

  // Cancelled appointment
  await prisma.appointment.create({
    data: {
      clientId:        olivia.id,
      therapistId:     sophie.id,
      treatmentId:     deepCleanse.id,
      status:          AppointmentStatus.CANCELLED,
      startTime:       new Date('2026-04-30T09:00:00Z'),
      endTime:         new Date('2026-04-30T10:00:00Z'),
      durationMinutes: 60,
      price:           95,
      discountAmount:  0,
      totalAmount:     95,
      depositAmount:   0,
      depositPaid:     false,
      cancelledAt:     new Date('2026-04-28T14:22:00Z'),
      cancelReason:    'Client unavailable — rescheduling requested.',
    },
  })
  console.log('  ✓ Appointments')

  // ── Payments ──────────────────────────────────────────────────────────────
  await Promise.all([
    prisma.payment.create({
      data: {
        clientId:      emma.id,
        appointmentId: appt1.id,
        amount:        140,
        status:        PaymentStatus.SUCCEEDED,
        method:        PaymentMethod.CARD,
        stripePaymentId: 'pi_test_emma_appt1',
        paidAt:        new Date('2026-04-15T11:35:00Z'),
      },
    }),
    prisma.payment.create({
      data: {
        clientId:      noah.id,
        appointmentId: appt2.id,
        amount:        115,
        status:        PaymentStatus.SUCCEEDED,
        method:        PaymentMethod.CARD,
        stripePaymentId: 'pi_test_noah_appt2',
        paidAt:        new Date('2026-04-22T15:35:00Z'),
      },
    }),
    prisma.payment.create({
      data: {
        clientId:      charlotte.id,
        appointmentId: appt3.id,
        amount:        160,
        status:        PaymentStatus.SUCCEEDED,
        method:        PaymentMethod.CARD,
        stripePaymentId: 'pi_test_charlotte_appt3',
        paidAt:        new Date('2026-04-28T12:35:00Z'),
      },
    }),
    // Deposit for future appointment
    prisma.payment.create({
      data: {
        clientId:      isabella.id,
        appointmentId: appt4.id,
        amount:        30,
        status:        PaymentStatus.SUCCEEDED,
        method:        PaymentMethod.CARD,
        stripePaymentId: 'pi_test_isabella_deposit',
        paidAt:        new Date('2026-05-01T10:00:00Z'),
        metadata:      { type: 'deposit' },
      },
    }),
  ])
  console.log('  ✓ Payments')

  // ── Reviews ───────────────────────────────────────────────────────────────
  await Promise.all([
    prisma.review.create({
      data: {
        clientId:       emma.id,
        therapistId:    sophie.id,
        treatmentId:    signatureFacial.id,
        appointmentId:  appt1.id,
        rating:         5,
        therapistRating: 5,
        title:          'Absolutely transformative',
        body:           'Sophie is a true artist. My skin has never looked better — lifted, luminous, and genuinely glowing. The 90-minute signature facial is worth every penny. I\'ll be back monthly.',
        isVerified:     true,
        isPublished:    true,
        publishedAt:    new Date('2026-04-16T10:00:00Z'),
      },
    }),
    prisma.review.create({
      data: {
        clientId:       noah.id,
        therapistId:    amara.id,
        treatmentId:    swedishMassage.id,
        appointmentId:  appt2.id,
        rating:         5,
        therapistRating: 5,
        title:          'Best massage I\'ve ever had',
        body:           'Amara completely understood my needs from the first minute. The pressure was perfect and my back hasn\'t felt this good in years. Already booked my next session.',
        isVerified:     true,
        isPublished:    true,
        publishedAt:    new Date('2026-04-23T09:00:00Z'),
        replyBody:      'Thank you so much, Noah! We look forward to welcoming you back. — Amara',
        repliedAt:      new Date('2026-04-23T14:30:00Z'),
      },
    }),
    prisma.review.create({
      data: {
        clientId:       charlotte.id,
        therapistId:    sophie.id,
        treatmentId:    ageDefying.id,
        appointmentId:  appt3.id,
        rating:         4,
        therapistRating: 5,
        title:          'Wonderful experience',
        body:           'Gorgeous treatment and Sophie was exceptional. The room felt a little warm but that\'s a minor point — the results speak for themselves.',
        isVerified:     true,
        isPublished:    false,
      },
    }),
  ])
  console.log('  ✓ Reviews')

  // ── Loyalty Transactions ──────────────────────────────────────────────────
  await prisma.loyaltyTransaction.createMany({
    data: [
      {
        clientId:      emma.id,
        points:        140,
        type:          LoyaltyType.EARNED,
        description:   'Points earned on Antigravity Signature Facial (90 min)',
        appointmentId: appt1.id,
        expiresAt:     new Date('2027-04-15'),
      },
      {
        clientId:      emma.id,
        points:        150,
        type:          LoyaltyType.BONUS,
        description:   'Welcome bonus — thank you for joining Antigravity Rewards',
        expiresAt:     new Date('2027-01-01'),
      },
      {
        clientId:      noah.id,
        points:        115,
        type:          LoyaltyType.EARNED,
        description:   'Points earned on Swedish Relaxation Massage (90 min)',
        appointmentId: appt2.id,
        expiresAt:     new Date('2027-04-22'),
      },
      {
        clientId:      noah.id,
        points:        -35,
        type:          LoyaltyType.REDEEMED,
        description:   'Points redeemed — £3.50 discount applied',
        expiresAt:     null,
      },
      {
        clientId:      charlotte.id,
        points:        160,
        type:          LoyaltyType.EARNED,
        description:   'Points earned on Age-Defying Radiance Treatment',
        appointmentId: appt3.id,
        expiresAt:     new Date('2027-04-28'),
      },
      {
        clientId:      isabella.id,
        points:        125,
        type:          LoyaltyType.EARNED,
        description:   'Points earned on Hot Stone Ritual (upcoming)',
        expiresAt:     new Date('2027-05-10'),
      },
      {
        clientId:      olivia.id,
        points:        60,
        type:          LoyaltyType.BONUS,
        description:   'Loyalty bonus — Spring Renewal campaign',
        expiresAt:     new Date('2026-12-31'),
      },
    ],
  })
  console.log('  ✓ Loyalty transactions')

  // ── Gift Vouchers ─────────────────────────────────────────────────────────
  const voucher1 = await prisma.giftVoucher.create({
    data: {
      code:           'GIFT-AG-XMAS25',
      purchaserId:    emma.id,
      recipientId:    charlotte.id,
      recipientEmail: 'charlotte.davies@email.com',
      recipientName:  'Charlotte Davies',
      initialValue:   150,
      remainingValue: 150,
      status:         VoucherStatus.ACTIVE,
      expiresAt:      new Date('2026-12-31'),
      message:        'Treating you to something beautiful — enjoy every moment! Love, Emma x',
    },
  })

  const voucher2 = await prisma.giftVoucher.create({
    data: {
      code:           'GIFT-AG-BDAY24',
      purchaserId:    isabella.id,
      recipientId:    olivia.id,
      recipientEmail: 'olivia.johnson@email.com',
      recipientName:  'Olivia Johnson',
      initialValue:   100,
      remainingValue: 0,
      status:         VoucherStatus.REDEEMED,
      expiresAt:      new Date('2025-12-31'),
      redeemedAt:     new Date('2025-11-18T12:00:00Z'),
      message:        'Happy birthday gorgeous! Pamper yourself — you deserve it!',
    },
  })

  // Payments for voucher purchases
  await Promise.all([
    prisma.payment.create({
      data: {
        clientId:       emma.id,
        giftVoucherId:  voucher1.id,
        amount:         150,
        status:         PaymentStatus.SUCCEEDED,
        method:         PaymentMethod.CARD,
        stripePaymentId: 'pi_test_voucher_gift1',
        paidAt:         new Date('2025-12-20T14:00:00Z'),
      },
    }),
    prisma.payment.create({
      data: {
        clientId:       isabella.id,
        giftVoucherId:  voucher2.id,
        amount:         100,
        status:         PaymentStatus.SUCCEEDED,
        method:         PaymentMethod.CARD,
        stripePaymentId: 'pi_test_voucher_gift2',
        paidAt:         new Date('2024-11-10T11:30:00Z'),
      },
    }),
  ])
  console.log('  ✓ Gift vouchers & voucher payments')

  // ── Audit Logs ────────────────────────────────────────────────────────────
  await prisma.auditLog.createMany({
    data: [
      {
        adminUserId: superAdmin.id,
        action:      'CREATE',
        entity:      'Campaign',
        entityId:    campaign.id,
        after:       { name: campaign.name, status: campaign.status },
        ipAddress:   '192.168.1.10',
        userAgent:   'Mozilla/5.0',
      },
      {
        adminUserId: manager.id,
        action:      'PUBLISH',
        entity:      'Review',
        entityId:    'review_emma',
        before:      { isPublished: false },
        after:       { isPublished: true },
        ipAddress:   '192.168.1.11',
        userAgent:   'Mozilla/5.0',
      },
    ],
  })
  console.log('  ✓ Audit logs')

  console.log('\n✅ Seed complete!')
  console.log(`   Categories:           5`)
  console.log(`   Treatments:           13`)
  console.log(`   Therapists:           4`)
  console.log(`   Clients:              6`)
  console.log(`   Admin users:          2`)
  console.log(`   Appointments:         6  (3 completed, 2 confirmed, 1 cancelled)`)
  console.log(`   Payments:             6`)
  console.log(`   Reviews:              3  (2 published)`)
  console.log(`   Loyalty transactions: 7`)
  console.log(`   Gift vouchers:        2  (1 active, 1 redeemed)`)
  console.log(`   Promotions:           2`)
  console.log(`   Time blocks:          4`)
  console.log(`   Audit logs:           2`)
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
