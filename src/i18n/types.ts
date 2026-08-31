export type Language = "en" | "hi" | "mr";

export interface Translations {
  appName: string;

  nav: {
    home: string;
    howItWorks: string;
    services: string;
    help: string;
    login: string;
    getStarted: string;
    dashboard: string;
    bookSlot: string;
    liveQueue: string;
    myProduce: string;
    history: string;
    profile: string;
    book: string;
    queue: string;
    aboutUs: string;
    logout: string;
  };

  common: {
    back: string;
    sampleData: string;
    viewAll: string;
    refresh: string;
    tryAgain: string;
    loading: string;
    save: string;
    cancel: string;
    edit: string;
    continueLabel: string;
    optional: string;
    required: string;
  };

  // ---- Public landing page ----
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    liveQueueLabel: string;
    tokenLabel: string;
    centreLabel: string;
  };
  landingQuickActions: {
    heading: string;
    cropQuality: { title: string; desc: string };
    trackPayment: { title: string; desc: string };
    helpSupport: { title: string; desc: string };
  };
  howItWorks: {
    heading: string;
    subheading: string;
    steps: { title: string; desc: string }[];
  };
  queue: {
    heading: string;
    subheading: string;
    currentServing: string;
    yourToken: string;
    farmersAhead: string;
    estimatedWait: string;
    queueStatus: string;
    statusMoving: string;
    viewLiveQueue: string;
    estimateNote: string;
  };
  timeline: {
    heading: string;
    subheading: string;
    steps: string[];
  };
  benefits: {
    heading: string;
    items: { title: string; desc: string }[];
  };
  cta: {
    heading: string;
    subtext: string;
    primary: string;
    secondary: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    helpSupport: string;
    language: string;
    privacy: string;
    terms: string;
    contact: string;
    copyright: string;
    demoNotice: string;
  };

  // ---- Booking flow (/book-slot) ----
  booking: {
    title: string;
    subtitle: string;
    infoBanner: string;
    steps: { centre: string; produce: string; date: string; time: string; confirm: string };
    stepCentre: {
      heading: string;
      subheading: string;
      useLocation: string;
      selectManually: string;
      state: string;
      district: string;
      tehsil: string;
      village: string;
      away: string;
      openToday: string;
      supports: string;
      availableSlots: string;
      select: string;
      selected: string;
    };
    stepProduce: {
      heading: string;
      crops: string;
      vegetables: string;
      quantityHeading: string;
      quantityHelper: string;
      unitKg: string;
      unitQuintal: string;
      errorRequired: string;
      errorPositive: string;
      errorMax: string;
    };
    stepDate: {
      heading: string;
      full: string;
      closed: string;
      slotsLeft: string;
    };
    stepTime: {
      heading: string;
      morning: string;
      afternoon: string;
      slotsLeft: string;
      few: string;
      full: string;
      selected: string;
    };
    review: {
      heading: string;
      centre: string;
      produce: string;
      quantity: string;
      date: string;
      time: string;
      note: string;
      edit: string;
      confirm: string;
    };
    confirmation: {
      heading: string;
      yourToken: string;
      showQr: string;
      viewQueue: string;
      getDirections: string;
      download: string;
      note1: string;
      note2: string;
      note3: string;
    };
    nav: {
      next: string;
      back: string;
    };
  };

  // ---- Farmer dashboard (/dashboard) ----
  welcome: {
    greeting: string;
    subtitle: string;
  };
  activeBooking: {
    heading: string;
    produce: string;
    quantity: string;
    appointment: string;
    yourToken: string;
    farmersAhead: string;
    estimatedWait: string;
    queueStatus: string;
    viewLiveQueue: string;
    estimateNote: string;
    noActive: { title: string; desc: string; cta: string };
  };
  queueStatusLabels: {
    normal: string;
    slightDelay: string;
    heavyDelay: string;
    paused: string;
    normalDesc: string;
    slightDelayDesc: string;
    heavyDelayDesc: string;
    pausedDesc: string;
  };
  queueSummary: {
    heading: string;
    currentlyServing: string;
    yourToken: string;
    farmersAhead: string;
    estimatedWait: string;
    queueStatus: string;
    viewLiveQueue: string;
    estimateNote: string;
  };
  quickActions: {
    heading: string;
    bookSlot: { title: string; desc: string };
    trackQueue: { title: string; desc: string };
    checkProduce: { title: string; desc: string };
    myHistory: { title: string; desc: string };
  };
  upcoming: {
    heading: string;
    tomorrow: string;
    produce: string;
    quantity: string;
    time: string;
    token: string;
    viewBooking: string;
    none: { title: string; desc: string; cta: string };
  };
  procurementStatus: {
    heading: string;
    steps: string[];
    viewDetails: string;
  };
  payment: {
    heading: string;
    processing: string;
    completed: string;
    note: string;
    viewPayment: string;
    viewReceipt: string;
  };
  notifications: {
    heading: string;
    empty: { title: string; desc: string };
  };
  help: {
    heading: string;
    faq: string;
    contact: string;
    language: string;
  };

  // ---- Live queue (/queue) ----
  queuePage: {
    title: string;
    subtitle: string;
    centre: {
      produce: string;
      quantity: string;
      appointment: string;
      today: string;
      open: string;
      getDirections: string;
    };
    tokenCard: {
      heading: string;
      currentlyServing: string;
      yourToken: string;
      farmersAhead: string;
      estimatedWait: string;
    };
    position: {
      heading: string;
      yourPosition: string;
      outOf: string;
    };
    eta: {
      heading: string;
      estimatedLabel: string;
      note: string;
    };
    whatToDo: {
      heading: string;
      notImmediate: { line1: string; line2: string };
      approaching: { line1: string; line2: string };
      called: { line1: string; line2: string };
    };
    visualization: {
      heading: string;
      nowServing: string;
      yourToken: string;
      demoNote: string;
    };
    liveUpdate: {
      live: string;
      updated: string;
      justNow: string;
    };
    turnApproaching: {
      heading: string;
      message: string;
      keepReady: string;
    };
    tokenCalled: {
      heading: string;
      message: string;
      counter: string;
      nowServing: string;
      viewProcurement: string;
    };
    counterInfo: {
      heading: string;
      assigned: string;
      ready: string;
      notAssigned: string;
    };
    centreDelay: {
      heading: string;
      message: string;
      previous: string;
      updated: string;
      note: string;
    };
    centrePaused: {
      heading: string;
      message: string;
      reason: string;
      expected: string;
      button: string;
    };
    notificationSettings: {
      heading: string;
      turnApproaching: string;
      tokenCalled: string;
      queueDelay: string;
      appointmentReminder: string;
    };
    quickActions: {
      heading: string;
      bookAnother: string;
      viewProcurement: string;
      viewPayment: string;
      getHelp: string;
    };
    centreDetails: {
      heading: string;
      address: string;
      hours: string;
      supportedProduce: string;
      status: string;
    };
    emptyStates: {
      noActive: { title: string; desc: string; cta: string };
      notCheckedIn: { title: string; desc: string; cta: string };
      completed: { title: string; desc: string; cta: string };
    };
    error: {
      title: string;
      desc: string;
      cta: string;
    };
  };

  // ---- Auth (/login, /register) ----
  auth: {
    login: {
      heading: string;
      subheading: string;
      mobileLabel: string;
      mobilePlaceholder: string;
      sendOtp: string;
      otpHeading: string;
      otpSubheading: string;
      otpLabel: string;
      resendOtp: string;
      resendIn: string;
      changeNumber: string;
      continueLabel: string;
      verifying: string;
      invalidMobile: string;
      invalidOtp: string;
      noAccount: string;
      registerLink: string;
      backToLogin: string;
      demoOtpHint: string;
    };
    register: {
      heading: string;
      subheading: string;
      stepBasic: string;
      stepLocation: string;
      stepLanguage: string;
      stepConsent: string;
      stepDone: string;
      name: string;
      namePlaceholder: string;
      guardianName: string;
      guardianPlaceholder: string;
      mobile: string;
      verified: string;
      village: string;
      villagePlaceholder: string;
      tehsil: string;
      tehsilPlaceholder: string;
      district: string;
      districtPlaceholder: string;
      state: string;
      statePlaceholder: string;
      preferredLanguage: string;
      languageSubtitle: string;
      languageHint: string;
      useMyLocation: string;
      locating: string;
      consentHeading: string;
      consentSubtitle: string;
      consentTerms: string;
      consentProcurement: string;
      termsLink: string;
      privacyLink: string;
      submit: string;
      submitting: string;
      haveAccount: string;
      loginLink: string;
      selectPlaceholder: string;
      back: string;
      continue: string;
      successHeading: string;
      successSubheading: string;
      goToDashboard: string;
      benefits: { title: string; desc: string; icon: string }[];
    };
  };

  // ---- AI Crop / Produce quality assessment (/crop-quality) ----
  cropQualityPage: {
    heading: string;
    subheading: string;
    selectProduce: string;
    uploadHeading: string;
    uploadHint: string;
    takePhoto: string;
    chooseFromGallery: string;
    addAnother: string;
    removeImage: string;
    analyseButton: string;
    analysing: string;
    resultHeading: string;
    gradeLabel: string;
    confidenceLabel: string;
    issuesLabel: string;
    explanationLabel: string;
    priceRangeLabel: string;
    assessedOn: string;
    disclaimer: string;
    newAssessment: string;
    demoNotice: string;
  };

  // ---- Procurement & payment status (/procurement, /payment) ----
  procurementPage: {
    heading: string;
    subheading: string;
    timelineHeading: string;
    steps: { key: string; label: string }[];
    details: {
      produce: string;
      quantity: string;
      acceptedQuantity: string;
      appliedRate: string;
      totalAmount: string;
      centre: string;
      date: string;
      paymentStatus: string;
      transactionRef: string;
    };
    viewReceipt: string;
    downloadReceipt: string;
    contactSupport: string;
    raiseGrievance: string;
  };
  paymentPage: {
    heading: string;
    subheading: string;
    statusProcessing: string;
    statusCompleted: string;
    amountLabel: string;
    modeLabel: string;
    modeValue: string;
    referenceLabel: string;
    dateLabel: string;
    bankLabel: string;
    note: string;
    viewReceipt: string;
    downloadReceipt: string;
    needHelp: string;
  };

  // ---- History (/history) ----
  historyPage: {
    heading: string;
    subheading: string;
    tabs: { bookings: string; procurement: string; payments: string; assessments: string };
    empty: string;
  };

  // ---- Profile (/profile) ----
  profilePage: {
    heading: string;
    editProfile: string;
    fields: {
      name: string;
      mobile: string;
      village: string;
      tehsil: string;
      district: string;
      preferredLanguage: string;
    };
    settingsHeading: string;
    settings: {
      language: string;
      notifications: string;
      helpFaq: string;
    };
    logout: string;
    saveChanges: string;
  };

  // ---- Procurement Officer dashboard (/officer) ----
  officer: {
    title: string;
    subtitle: string;
    summary: {
      todaysBookings: string;
      checkedIn: string;
      waiting: string;
      currentlyServing: string;
      completed: string;
      backlog: string;
    };
    queue: {
      heading: string;
      currentToken: string;
      nextToken: string;
      waitingTokens: string;
      callNext: string;
      verifyToken: string;
      checkIn: string;
      noShow: string;
      requeue: string;
    };
    counter: {
      heading: string;
      available: string;
      busy: string;
      paused: string;
      maintenance: string;
    };
    workflow: {
      heading: string;
      verifyFarmer: string;
      produceDetails: string;
      grossWeight: string;
      tareWeight: string;
      netWeight: string;
      accept: string;
      reject: string;
      rejectionReason: string;
      appliedRate: string;
      totalAmount: string;
      updateStatus: string;
    };
  };

  // ---- Admin dashboard (/admin) ----
  admin: {
    title: string;
    subtitle: string;
    summary: {
      totalCentres: string;
      todaysBookings: string;
      activeQueues: string;
      completed: string;
      avgWait: string;
      throughput: string;
      noShowRate: string;
      paymentExceptions: string;
    };
    centres: {
      heading: string;
      name: string;
      status: string;
      queueSize: string;
      estWait: string;
      throughput: string;
    };
    analytics: {
      heading: string;
      waitingTime: string;
      slotUtilization: string;
      noShowRate: string;
      acceptanceRate: string;
      centrePerformance: string;
      paymentExceptions: string;
    };
    management: {
      heading: string;
      centreManagement: string;
      capacityConfig: string;
      userManagement: string;
      auditLogs: string;
    };
  };
  about: {
    heading: string;
    subheading: string;
    description1: string;
    description2: string;
    feature1Title: string;
    feature1Desc: string;
    feature2Title: string;
    feature2Desc: string;
    feature3Title: string;
    feature3Desc: string;
  };
}
