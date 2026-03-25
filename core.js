(function createMarketplaceCore(globalScope) {
  const SERVICE_DEFINITIONS = {
    home_cleaning: {
      key: "home_cleaning",
      icon: "Spark",
      names: { en: "Home Cleaning", hi: "घर की सफाई" },
      description: {
        en: "Recurring and deep cleaning packages with trained home cleaners.",
        hi: "प्रशिक्षित सफाईकर्मियों के साथ नियमित और डीप क्लीनिंग पैकेज।",
      },
      defaultBookingType: "instant",
    },
    plumbing: {
      key: "plumbing",
      icon: "Pipe",
      names: { en: "Plumbing", hi: "प्लंबिंग" },
      description: {
        en: "Quick fixes, fixture installations, and diagnostic plumbing visits.",
        hi: "फिक्सचर रिपेयर, इंस्टॉलेशन और प्लंबिंग जांच सेवा।",
      },
      defaultBookingType: "request",
    },
    cooking: {
      key: "cooking",
      icon: "Cook",
      names: { en: "Cooking", hi: "रसोइया" },
      description: {
        en: "Meal prep and daily cooking support for busy households.",
        hi: "व्यस्त परिवारों के लिए मील प्रेप और डेली कुकिंग सहायता।",
      },
      defaultBookingType: "instant",
    },
    driver: {
      key: "driver",
      icon: "Drive",
      names: { en: "Driver", hi: "ड्राइवर" },
      description: {
        en: "Hourly driver bookings for errands, office runs, or family visits.",
        hi: "घंटे के आधार पर ड्राइवर बुकिंग, ऑफिस या पारिवारिक जरूरतों के लिए।",
      },
      defaultBookingType: "instant",
    },
    laundry: {
      key: "laundry",
      icon: "Wash",
      names: { en: "Laundry", hi: "लॉन्ड्री" },
      description: {
        en: "Pickup and delivery laundry with wash, fold, and dry-clean options.",
        hi: "पिकअप और डिलीवरी के साथ वॉश, फोल्ड और ड्राई-क्लीन विकल्प।",
      },
      defaultBookingType: "instant",
    },
  };

  const ICON_MAP = {
    Spark: "🧹",
    Pipe: "🔧",
    Cook: "🍳",
    Drive: "🚗",
    Wash: "👕",
  };

  const STORAGE_KEY = "sevahome-marketplace-state-v1";
  const VERSION = 1;

  function makeId(prefix) {
    return prefix + "_" + Math.random().toString(36).slice(2, 10);
  }

  function addDays(date, days) {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
  }

  function toISODate(date) {
    return date.toISOString().slice(0, 10);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function roundCurrency(value) {
    return Math.round(Number(value || 0));
  }

  function parseDateTime(dateValue, timeValue) {
    if (!dateValue || !timeValue) {
      return null;
    }

    return new Date(dateValue + "T" + timeValue + ":00");
  }

  function getBookingTiming(booking, packageConfig) {
    const durationHours = Number(
      booking.duration_hours ||
        booking.durationHours ||
        (packageConfig && packageConfig.durationHours) ||
        1
    );

    if (booking.service === "driver") {
      const start = parseDateTime(booking.date, booking.start_time);
      if (!start) {
        return null;
      }

      return {
        start,
        end: new Date(start.getTime() + durationHours * 60 * 60 * 1000),
        durationHours,
      };
    }

    if (booking.service === "laundry") {
      const start = parseDateTime(booking.pickup_date, booking.pickup_time);
      if (!start) {
        return null;
      }

      return {
        start,
        end: new Date(start.getTime() + 60 * 60 * 1000),
        durationHours: 1,
      };
    }

    const start = parseDateTime(booking.date, booking.time);
    if (!start) {
      return null;
    }

    return {
      start,
      end: new Date(start.getTime() + durationHours * 60 * 60 * 1000),
      durationHours,
    };
  }

  function overlaps(left, right) {
    return left.start < right.end && right.start < left.end;
  }

  function getStateSummary(state) {
    const activeBookings = state.bookings.filter(
      (booking) => booking.status !== "cancelled"
    );
    const pendingWorkers = state.workers.filter(
      (worker) => worker.verification_status === "pending_review"
    );

    return {
      bookingsToday: activeBookings.length,
      liveWorkers: state.workers.filter(
        (worker) => worker.verification_status === "approved"
      ).length,
      pendingWorkers: pendingWorkers.length,
      revenue: activeBookings.reduce((sum, booking) => sum + booking.amount, 0),
    };
  }

  function createSeedState(now) {
    const today = now ? new Date(now) : new Date();
    const tomorrow = toISODate(addDays(today, 1));
    const twoDays = toISODate(addDays(today, 2));
    const yesterday = toISODate(addDays(today, -1));

    return {
      version: VERSION,
      settings: {
        launchCity: "Bengaluru",
        supportedAreas: [
          "Indiranagar",
          "Koramangala",
          "HSR Layout",
          "Whitefield",
          "Jayanagar",
          "Malleshwaram",
        ],
        cancellationCutoffHours: 4,
        lateCancellationFeeRate: 0.2,
        currency: "INR",
        supportPhone: "+91 93413 79721",
        supportLink: "https://wa.me/919341379721",
      },
      currentUserId: "user_demo",
      users: [
        {
          id: "user_demo",
          name: "Aarav Sharma",
          phone: "+91 90000 11111",
          preferred_language: "en",
          addresses: [
            {
              id: "addr_home",
              label: "Home",
              city: "Bengaluru",
              area: "Indiranagar",
              line1: "12, 5th Cross, Indiranagar",
            },
          ],
          primary_address_id: "addr_home",
        },
      ],
      workers: [
        {
          id: "worker_clean_1",
          name: "Meena S",
          services: ["home_cleaning"],
          areas: ["Indiranagar", "Koramangala", "HSR Layout"],
          verification_status: "approved",
          phone_verified: true,
          id_submitted: true,
          rating: 4.9,
          completed_jobs: 48,
        },
        {
          id: "worker_clean_2",
          name: "Shabana K",
          services: ["home_cleaning", "laundry"],
          areas: ["Whitefield", "Indiranagar", "HSR Layout"],
          verification_status: "approved",
          phone_verified: true,
          id_submitted: true,
          rating: 4.7,
          completed_jobs: 29,
        },
        {
          id: "worker_plumb_1",
          name: "Raghav P",
          services: ["plumbing"],
          areas: ["Indiranagar", "Koramangala", "Jayanagar"],
          verification_status: "approved",
          phone_verified: true,
          id_submitted: true,
          rating: 4.8,
          completed_jobs: 36,
        },
        {
          id: "worker_plumb_2",
          name: "Suresh T",
          services: ["plumbing"],
          areas: ["Whitefield", "HSR Layout"],
          verification_status: "pending_review",
          phone_verified: true,
          id_submitted: true,
          rating: 4.5,
          completed_jobs: 14,
        },
        {
          id: "worker_cook_1",
          name: "Latha R",
          services: ["cooking"],
          areas: ["Indiranagar", "Koramangala", "Malleshwaram"],
          verification_status: "approved",
          phone_verified: true,
          id_submitted: true,
          rating: 4.9,
          completed_jobs: 56,
        },
        {
          id: "worker_driver_1",
          name: "Prakash N",
          services: ["driver"],
          areas: ["Indiranagar", "Koramangala", "HSR Layout"],
          verification_status: "approved",
          phone_verified: true,
          id_submitted: true,
          rating: 4.8,
          completed_jobs: 65,
        },
        {
          id: "worker_driver_2",
          name: "Harish V",
          services: ["driver"],
          areas: ["Whitefield", "Indiranagar"],
          verification_status: "approved",
          phone_verified: true,
          id_submitted: true,
          rating: 4.6,
          completed_jobs: 31,
        },
        {
          id: "worker_laundry_1",
          name: "FreshFold Hub",
          services: ["laundry"],
          areas: ["Indiranagar", "Koramangala", "Whitefield", "HSR Layout"],
          verification_status: "approved",
          phone_verified: true,
          id_submitted: true,
          rating: 4.7,
          completed_jobs: 112,
          partner_type: "operational_partner",
        },
      ],
      packages: [
        {
          id: "pkg_clean_quick",
          service: "home_cleaning",
          name: { en: "Quick Home Refresh", hi: "क्विक होम रिफ्रेश" },
          booking_type: "instant",
          price: 899,
          durationHours: 2,
          areaCoverage: ["Indiranagar", "Koramangala", "HSR Layout", "Whitefield"],
          description: {
            en: "Kitchen, living room, and bathroom touch-up for smaller homes.",
            hi: "छोटे घरों के लिए किचन, लिविंग रूम और बाथरूम टच-अप।",
          },
        },
        {
          id: "pkg_clean_deep",
          service: "home_cleaning",
          name: { en: "Deep Clean Plus", hi: "डीप क्लीन प्लस" },
          booking_type: "instant",
          price: 1599,
          durationHours: 4,
          areaCoverage: ["Indiranagar", "Koramangala", "HSR Layout", "Whitefield"],
          description: {
            en: "Full apartment deep clean with kitchen degreasing and dust lift.",
            hi: "पूरा अपार्टमेंट डीप क्लीन, किचन डीग्रीसिंग और डस्ट रिमूवल।",
          },
        },
        {
          id: "pkg_plumb_fix",
          service: "plumbing",
          name: { en: "Fixture Repair", hi: "फिक्सचर रिपेयर" },
          booking_type: "instant",
          price: 699,
          durationHours: 2,
          areaCoverage: ["Indiranagar", "Koramangala", "Jayanagar"],
          description: {
            en: "Tap, flush, or shower repairs with fixed labor pricing.",
            hi: "टैप, फ्लश या शॉवर रिपेयर के लिए फिक्स्ड लेबर प्राइसिंग।",
          },
        },
        {
          id: "pkg_plumb_diag",
          service: "plumbing",
          name: { en: "Leak Diagnosis Visit", hi: "लीक जांच विजिट" },
          booking_type: "request",
          price: 499,
          durationHours: 1,
          areaCoverage: ["Indiranagar", "Koramangala", "Jayanagar", "Whitefield"],
          description: {
            en: "Manual confirmation flow for variable plumbing jobs and hidden leaks.",
            hi: "वैरिएबल प्लंबिंग जॉब और छिपे लीक्स के लिए मैनुअल कन्फर्मेशन।",
          },
        },
        {
          id: "pkg_cook_daily",
          service: "cooking",
          name: { en: "Daily Meal Prep", hi: "डेली मील प्रेप" },
          booking_type: "instant",
          price: 799,
          durationHours: 3,
          areaCoverage: ["Indiranagar", "Koramangala", "Malleshwaram"],
          description: {
            en: "Cook for breakfast or dinner prep for up to four family members.",
            hi: "चार सदस्यों तक के परिवार के लिए नाश्ता या डिनर प्रेप।",
          },
        },
        {
          id: "pkg_driver_4h",
          service: "driver",
          name: { en: "4-Hour Driver Slot", hi: "4 घंटे का ड्राइवर स्लॉट" },
          booking_type: "instant",
          price: 899,
          durationHours: 4,
          areaCoverage: ["Indiranagar", "Koramangala", "HSR Layout", "Whitefield"],
          serviceAreaLimit: "Within city core",
          description: {
            en: "Ideal for school, work, and shopping errands within Bengaluru.",
            hi: "बेंगलुरु के भीतर स्कूल, काम और शॉपिंग के लिए उपयुक्त।",
          },
        },
        {
          id: "pkg_driver_8h",
          service: "driver",
          name: { en: "8-Hour Driver Slot", hi: "8 घंटे का ड्राइवर स्लॉट" },
          booking_type: "instant",
          price: 1699,
          durationHours: 8,
          areaCoverage: ["Indiranagar", "Koramangala", "HSR Layout"],
          serviceAreaLimit: "Within city + nearby districts",
          description: {
            en: "Full-day household driver booking with flexible stops.",
            hi: "फ्लेक्सिबल स्टॉप्स के साथ पूरे दिन का घरेलू ड्राइवर बुकिंग।",
          },
        },
        {
          id: "pkg_laundry_fold",
          service: "laundry",
          name: { en: "Wash & Fold Bundle", hi: "वॉश एंड फोल्ड बंडल" },
          booking_type: "instant",
          price: 499,
          durationHours: 1,
          areaCoverage: ["Indiranagar", "Koramangala", "Whitefield", "HSR Layout"],
          description: {
            en: "Pickup and next-day delivery for a family laundry bundle.",
            hi: "परिवार के कपड़ों के लिए पिकअप और अगले दिन डिलीवरी।",
          },
        },
        {
          id: "pkg_laundry_premium",
          service: "laundry",
          name: { en: "Premium Dry Clean", hi: "प्रीमियम ड्राई क्लीन" },
          booking_type: "instant",
          price: 799,
          durationHours: 1,
          areaCoverage: ["Indiranagar", "Koramangala", "Whitefield"],
          description: {
            en: "Pickup and carefully finished dry-clean service for special garments.",
            hi: "विशेष कपड़ों के लिए पिकअप और सावधानीपूर्वक ड्राई-क्लीन सेवा।",
          },
        },
      ],
      bookings: [
        {
          id: "booking_complete_demo",
          user_id: "user_demo",
          city: "Dehradun",
          area: "Indiranagar",
          address_line: "12, 5th Cross, Indiranagar",
          service: "home_cleaning",
          package_id: "pkg_clean_quick",
          package_name: "Quick Home Refresh",
          booking_type: "instant",
          amount: 899,
          date: yesterday,
          time: "10:00",
          duration_hours: 2,
          assigned_worker_id: "worker_clean_1",
          payment_status: "paid",
          assignment_status: "assigned",
          status: "completed",
          notes: "Focus on balcony dusting as well.",
          created_at: today.toISOString(),
        },
        {
          id: "booking_plumbing_pending",
          user_id: "user_demo",
          city: "Bengaluru",
          area: "Indiranagar",
          address_line: "12, 5th Cross, Indiranagar",
          service: "plumbing",
          package_id: "pkg_plumb_diag",
          package_name: "Leak Diagnosis Visit",
          booking_type: "request",
          amount: 499,
          date: tomorrow,
          time: "09:00",
          duration_hours: 1,
          assigned_worker_id: null,
          payment_status: "paid",
          assignment_status: "unassigned",
          status: "pending_confirmation",
          notes: "Water pressure issue in the guest bathroom.",
          created_at: today.toISOString(),
        },
        {
          id: "booking_laundry_live",
          user_id: "user_demo",
          city: "Bengaluru",
          area: "Indiranagar",
          address_line: "12, 5th Cross, Indiranagar",
          service: "laundry",
          package_id: "pkg_laundry_fold",
          package_name: "Wash & Fold Bundle",
          booking_type: "instant",
          amount: 499,
          pickup_date: tomorrow,
          pickup_time: "18:00",
          delivery_eta: twoDays + " 18:00",
          package_type_or_item_count: "1 family bundle",
          assigned_worker_id: "worker_laundry_1",
          payment_status: "paid",
          assignment_status: "assigned",
          status: "confirmed",
          pickup_status: "pickup_scheduled",
          delivery_status: "awaiting_processing",
          notes: "",
          created_at: today.toISOString(),
        },
      ],
      reviews: [],
      disputes: [
        {
          id: "dispute_demo",
          booking_id: "booking_plumbing_pending",
          note: "Customer asked for earlier slot if one opens.",
          status: "open",
        },
      ],
    };
  }

  function normalizeState(state) {
    const seeded = createSeedState();
    const base = state && state.version === VERSION ? clone(state) : seeded;
    base.settings = {
      ...seeded.settings,
      ...(base.settings || {}),
      supportPhone: seeded.settings.supportPhone,
      supportLink: seeded.settings.supportLink,
    };
    base.reviews = base.reviews || [];
    base.disputes = base.disputes || [];
    base.bookings = base.bookings || [];
    base.workers = base.workers || [];
    base.packages = base.packages || [];
    base.users = base.users || [];
    return base;
  }

  function loadState(storageLike) {
    if (!storageLike || typeof storageLike.getItem !== "function") {
      return createSeedState();
    }

    try {
      const raw = storageLike.getItem(STORAGE_KEY);
      if (!raw) {
        const seeded = createSeedState();
        saveState(storageLike, seeded);
        return seeded;
      }

      const parsed = JSON.parse(raw);
      const normalized = normalizeState(parsed);
      saveState(storageLike, normalized);
      return normalized;
    } catch (error) {
      const seeded = createSeedState();
      saveState(storageLike, seeded);
      return seeded;
    }
  }

  function saveState(storageLike, state) {
    if (!storageLike || typeof storageLike.setItem !== "function") {
      return;
    }

    storageLike.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function resetState(storageLike) {
    const seeded = createSeedState();
    saveState(storageLike, seeded);
    return seeded;
  }

  function getCurrentUser(state) {
    return state.users.find((user) => user.id === state.currentUserId) || state.users[0];
  }

  function getPrimaryAddress(state) {
    const user = getCurrentUser(state);
    return (
      user.addresses.find((address) => address.id === user.primary_address_id) ||
      user.addresses[0]
    );
  }

  function getPackage(state, packageId) {
    return state.packages.find((pkg) => pkg.id === packageId) || null;
  }

  function getWorker(state, workerId) {
    return state.workers.find((worker) => worker.id === workerId) || null;
  }

  function getBooking(state, bookingId) {
    return state.bookings.find((booking) => booking.id === bookingId) || null;
  }

  function getUserBookings(state, userId) {
    return state.bookings
      .filter((booking) => booking.user_id === userId)
      .slice()
      .sort((left, right) => new Date(right.created_at) - new Date(left.created_at));
  }

  function getReviewForBooking(state, bookingId) {
    return state.reviews.find((review) => review.booking_id === bookingId) || null;
  }

  function isServiceableAddress(state, city, area) {
    return city === state.settings.launchCity && state.settings.supportedAreas.includes(area);
  }

  function eligibleWorkers(state, service, area) {
    return state.workers
      .filter((worker) => worker.verification_status === "approved")
      .filter((worker) => worker.services.includes(service))
      .filter((worker) => worker.areas.includes(area))
      .slice()
      .sort((left, right) => right.rating - left.rating);
  }

  function workerHasConflict(state, workerId, bookingDraft, ignoreBookingId) {
    const packageConfig = getPackage(state, bookingDraft.package_id);
    const draftWindow = getBookingTiming(bookingDraft, packageConfig);
    if (!draftWindow) {
      return false;
    }

    return state.bookings
      .filter((booking) => booking.assigned_worker_id === workerId)
      .filter((booking) => booking.id !== ignoreBookingId)
      .filter((booking) => booking.status !== "cancelled")
      .some((booking) => {
        const bookingPackage = getPackage(state, booking.package_id);
        const liveWindow = getBookingTiming(booking, bookingPackage);
        return liveWindow ? overlaps(draftWindow, liveWindow) : false;
      });
  }

  function autoAssignWorker(state, bookingDraft) {
    const pool = eligibleWorkers(state, bookingDraft.service, bookingDraft.area);
    return (
      pool.find((worker) => !workerHasConflict(state, worker.id, bookingDraft, bookingDraft.id)) ||
      null
    );
  }

  function buildBookingFromInput(state, input) {
    const currentUser = getCurrentUser(state);
    const userAddress = getPrimaryAddress(state);
    const packageConfig = getPackage(state, input.package_id);

    if (!packageConfig) {
      throw new Error("Selected package could not be found.");
    }

    const city = input.city || userAddress.city;
    const area = input.area || userAddress.area;
    const addressLine = input.address_line || userAddress.line1;

    if (!isServiceableAddress(state, city, area)) {
      throw new Error("This address is outside the launch city or service area.");
    }

    if (!packageConfig.areaCoverage.includes(area)) {
      throw new Error("Selected package is not available in this area yet.");
    }

    const amount = roundCurrency(packageConfig.price);
    const booking = {
      id: makeId("booking"),
      user_id: currentUser.id,
      city,
      area,
      address_line: addressLine,
      service: packageConfig.service,
      package_id: packageConfig.id,
      package_name: packageConfig.name.en,
      booking_type: packageConfig.booking_type,
      amount,
      duration_hours: Number(input.duration_hours || packageConfig.durationHours || 1),
      assigned_worker_id: null,
      payment_status: "paid",
      assignment_status: "unassigned",
      status: packageConfig.booking_type === "request" ? "pending_confirmation" : "confirmed",
      notes: input.notes || "",
      created_at: new Date().toISOString(),
    };

    if (booking.service === "driver") {
      booking.date = input.date;
      booking.start_time = input.start_time;
      booking.service_area_limit = packageConfig.serviceAreaLimit || "";
    } else if (booking.service === "laundry") {
      booking.pickup_date = input.pickup_date;
      booking.pickup_time = input.pickup_time;
      booking.delivery_eta = input.delivery_eta || "";
      booking.package_type_or_item_count = input.package_type_or_item_count || "1 bundle";
      booking.pickup_status = "pickup_scheduled";
      booking.delivery_status = "awaiting_processing";
    } else {
      booking.date = input.date;
      booking.time = input.time;
    }

    return booking;
  }

  function createBooking(state, input) {
    const nextState = clone(state);
    const booking = buildBookingFromInput(nextState, input);

    if (booking.booking_type === "instant") {
      const assignedWorker = autoAssignWorker(nextState, booking);
      if (!assignedWorker) {
        throw new Error("No verified worker is available for that time yet.");
      }

      booking.assigned_worker_id = assignedWorker.id;
      booking.assignment_status = "assigned";
      if (booking.service === "driver") {
        booking.assigned_driver_id = assignedWorker.id;
      }
    }

    nextState.bookings.unshift(booking);
    return { state: nextState, booking };
  }

  function updateUserProfile(state, profileInput) {
    const nextState = clone(state);
    const user = getCurrentUser(nextState);
    const address = getPrimaryAddress(nextState);

    user.name = profileInput.name || user.name;
    user.phone = profileInput.phone || user.phone;
    user.preferred_language = profileInput.preferred_language || user.preferred_language;

    address.city = profileInput.city || address.city;
    address.area = profileInput.area || address.area;
    address.line1 = profileInput.line1 || address.line1;

    return { state: nextState, user };
  }

  function cancelBooking(state, bookingId, now) {
    const nextState = clone(state);
    const booking = getBooking(nextState, bookingId);

    if (!booking) {
      throw new Error("Booking was not found.");
    }

    if (booking.status === "cancelled") {
      throw new Error("Booking has already been cancelled.");
    }

    const packageConfig = getPackage(nextState, booking.package_id);
    const timing = getBookingTiming(booking, packageConfig);
    const current = now ? new Date(now) : new Date();
    const hoursUntil = timing ? (timing.start.getTime() - current.getTime()) / (60 * 60 * 1000) : 0;
    const fee =
      hoursUntil < nextState.settings.cancellationCutoffHours
        ? roundCurrency(booking.amount * nextState.settings.lateCancellationFeeRate)
        : 0;

    booking.status = "cancelled";
    booking.assignment_status = "unassigned";
    booking.cancellation_fee = fee;
    booking.refund_amount = booking.amount - fee;
    booking.payment_status = fee > 0 ? "partially_refunded" : "refunded";
    booking.cancelled_at = current.toISOString();

    return { state: nextState, booking };
  }

  function submitReview(state, bookingId, reviewInput) {
    const nextState = clone(state);
    const booking = getBooking(nextState, bookingId);

    if (!booking) {
      throw new Error("Booking was not found.");
    }

    if (booking.status !== "completed") {
      throw new Error("Only completed bookings can be rated.");
    }

    if (getReviewForBooking(nextState, bookingId)) {
      throw new Error("This booking already has a review.");
    }

    const review = {
      id: makeId("review"),
      booking_id: bookingId,
      worker_id: booking.assigned_worker_id,
      rating: Number(reviewInput.rating),
      comment: reviewInput.comment || "",
      created_at: new Date().toISOString(),
    };

    nextState.reviews.unshift(review);

    const worker = getWorker(nextState, booking.assigned_worker_id);
    if (worker) {
      const totalScore = worker.rating * worker.completed_jobs + review.rating;
      worker.completed_jobs += 1;
      worker.rating = Number((totalScore / worker.completed_jobs).toFixed(1));
    }

    return { state: nextState, review };
  }

  function updateWorkerVerification(state, workerId, status) {
    const nextState = clone(state);
    const worker = getWorker(nextState, workerId);
    if (!worker) {
      throw new Error("Worker was not found.");
    }

    worker.verification_status = status;
    return { state: nextState, worker };
  }

  function updatePackagePrice(state, packageId, price) {
    const nextState = clone(state);
    const pkg = getPackage(nextState, packageId);
    if (!pkg) {
      throw new Error("Package was not found.");
    }

    pkg.price = roundCurrency(price);
    return { state: nextState, package: pkg };
  }

  function assignBooking(state, bookingId, workerId) {
    const nextState = clone(state);
    const booking = getBooking(nextState, bookingId);
    const worker = getWorker(nextState, workerId);

    if (!booking) {
      throw new Error("Booking was not found.");
    }

    if (!worker) {
      throw new Error("Worker was not found.");
    }

    if (worker.verification_status !== "approved") {
      throw new Error("Only verified workers can be assigned.");
    }

    if (!worker.services.includes(booking.service)) {
      throw new Error("Worker does not cover this service.");
    }

    if (!worker.areas.includes(booking.area)) {
      throw new Error("Worker does not serve this area.");
    }

    if (workerHasConflict(nextState, worker.id, booking, booking.id)) {
      throw new Error("Worker is already booked for that time.");
    }

    booking.assigned_worker_id = worker.id;
    booking.assignment_status = booking.assignment_status === "assigned" ? "reassigned" : "assigned";
    booking.status = "confirmed";
    if (booking.service === "driver") {
      booking.assigned_driver_id = worker.id;
    }

    return { state: nextState, booking };
  }

  function updateLaundryTracking(state, bookingId, pickupStatus, deliveryStatus) {
    const nextState = clone(state);
    const booking = getBooking(nextState, bookingId);

    if (!booking || booking.service !== "laundry") {
      throw new Error("Laundry booking was not found.");
    }

    booking.pickup_status = pickupStatus || booking.pickup_status;
    booking.delivery_status = deliveryStatus || booking.delivery_status;

    return { state: nextState, booking };
  }

  function markBookingCompleted(state, bookingId) {
    const nextState = clone(state);
    const booking = getBooking(nextState, bookingId);
    if (!booking) {
      throw new Error("Booking was not found.");
    }

    booking.status = "completed";
    booking.assignment_status = booking.assigned_worker_id ? booking.assignment_status : "unassigned";

    if (booking.service === "laundry") {
      booking.pickup_status = "picked_up";
      booking.delivery_status = "delivered";
    }

    return { state: nextState, booking };
  }

  function openDispute(state, bookingId, note) {
    const nextState = clone(state);
    const booking = getBooking(nextState, bookingId);
    if (!booking) {
      throw new Error("Booking was not found.");
    }

    booking.status = "disputed";
    nextState.disputes.unshift({
      id: makeId("dispute"),
      booking_id: bookingId,
      note: note || "Customer support follow-up needed.",
      status: "open",
    });

    return { state: nextState, booking };
  }

  function refundBooking(state, bookingId, amount) {
    const nextState = clone(state);
    const booking = getBooking(nextState, bookingId);
    if (!booking) {
      throw new Error("Booking was not found.");
    }

    booking.payment_status = "refunded";
    booking.refund_amount = roundCurrency(amount || booking.amount);
    if (booking.status === "disputed") {
      booking.status = "completed";
    }

    const dispute = nextState.disputes.find((entry) => entry.booking_id === bookingId && entry.status === "open");
    if (dispute) {
      dispute.status = "resolved";
    }

    return { state: nextState, booking };
  }

  const MarketplaceCore = {
    STORAGE_KEY,
    VERSION,
    SERVICE_DEFINITIONS,
    ICON_MAP,
    createSeedState,
    loadState,
    saveState,
    resetState,
    clone,
    getStateSummary,
    getCurrentUser,
    getPrimaryAddress,
    getPackage,
    getWorker,
    getBooking,
    getUserBookings,
    getReviewForBooking,
    isServiceableAddress,
    eligibleWorkers,
    workerHasConflict,
    autoAssignWorker,
    getBookingTiming,
    createBooking,
    updateUserProfile,
    cancelBooking,
    submitReview,
    updateWorkerVerification,
    updatePackagePrice,
    assignBooking,
    updateLaundryTracking,
    markBookingCompleted,
    openDispute,
    refundBooking,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = MarketplaceCore;
  } else {
    globalScope.MarketplaceCore = MarketplaceCore;
  }
})(typeof window !== "undefined" ? window : globalThis);
