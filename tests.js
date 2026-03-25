const assert = require("assert");
const core = require("./core.js");

function runTest(name, fn) {
  try {
    fn();
    console.log("PASS", name);
  } catch (error) {
    console.error("FAIL", name);
    console.error(error.message);
    process.exitCode = 1;
  }
}

runTest("request plumbing booking stays pending until admin confirms", () => {
  const state = core.createSeedState(new Date("2026-03-23T09:00:00"));
  const result = core.createBooking(state, {
    package_id: "pkg_plumb_diag",
    city: "Bengaluru",
    area: "Indiranagar",
    address_line: "12, 5th Cross, Indiranagar",
    date: "2026-03-25",
    time: "10:00",
    notes: "Leak check",
  });

  assert.strictEqual(result.booking.status, "pending_confirmation");
  assert.strictEqual(result.booking.assigned_worker_id, null);
});

runTest("instant driver booking auto-assigns a verified driver", () => {
  const state = core.createSeedState(new Date("2026-03-23T09:00:00"));
  const result = core.createBooking(state, {
    package_id: "pkg_driver_4h",
    city: "Bengaluru",
    area: "Indiranagar",
    address_line: "12, 5th Cross, Indiranagar",
    date: "2026-03-25",
    start_time: "11:00",
  });

  assert.strictEqual(result.booking.status, "confirmed");
  assert.ok(result.booking.assigned_worker_id);
  assert.strictEqual(
    core.getWorker(result.state, result.booking.assigned_worker_id).verification_status,
    "approved"
  );
});

runTest("late cancellation applies a fee", () => {
  const state = core.createSeedState(new Date("2026-03-23T09:00:00"));
  const bookingResult = core.createBooking(state, {
    package_id: "pkg_clean_quick",
    city: "Bengaluru",
    area: "Indiranagar",
    address_line: "12, 5th Cross, Indiranagar",
    date: "2026-03-23",
    time: "13:00",
  });

  const cancelResult = core.cancelBooking(
    bookingResult.state,
    bookingResult.booking.id,
    new Date("2026-03-23T10:30:00")
  );

  assert.strictEqual(cancelResult.booking.status, "cancelled");
  assert.ok(cancelResult.booking.cancellation_fee > 0);
});

runTest("admin assignment rejects time conflicts for the same worker", () => {
  const state = core.createSeedState(new Date("2026-03-23T09:00:00"));
  const first = core.createBooking(state, {
    package_id: "pkg_clean_quick",
    city: "Bengaluru",
    area: "Indiranagar",
    address_line: "12, 5th Cross, Indiranagar",
    date: "2026-03-25",
    time: "10:00",
  });

  const second = core.createBooking(first.state, {
    package_id: "pkg_clean_quick",
    city: "Bengaluru",
    area: "Indiranagar",
    address_line: "12, 5th Cross, Indiranagar",
    date: "2026-03-25",
    time: "10:30",
  });

  const conflictingWorker = first.booking.assigned_worker_id;
  assert.throws(() => {
    core.assignBooking(second.state, second.booking.id, conflictingWorker);
  }, /already booked/);
});

runTest("laundry tracking updates pickup and delivery state", () => {
  const state = core.createSeedState(new Date("2026-03-23T09:00:00"));
  const result = core.updateLaundryTracking(
    state,
    "booking_laundry_live",
    "picked_up",
    "out_for_delivery"
  );

  const booking = core.getBooking(result.state, "booking_laundry_live");
  assert.strictEqual(booking.pickup_status, "picked_up");
  assert.strictEqual(booking.delivery_status, "out_for_delivery");
});

runTest("reviews are only accepted after completion", () => {
  const state = core.createSeedState(new Date("2026-03-23T09:00:00"));
  assert.throws(() => {
    core.submitReview(state, "booking_plumbing_pending", { rating: 5, comment: "Great" });
  }, /completed bookings/);
});

runTest("unsupported locations are rejected", () => {
  const state = core.createSeedState(new Date("2026-03-23T09:00:00"));
  assert.throws(() => {
    core.createBooking(state, {
      package_id: "pkg_clean_quick",
      city: "Mumbai",
      area: "Bandra",
      address_line: "Linking Road",
      date: "2026-03-25",
      time: "09:00",
    });
  }, /outside the launch city/);
});

runTest("unverified workers cannot be assigned", () => {
  const state = core.createSeedState(new Date("2026-03-23T09:00:00"));
  assert.throws(() => {
    core.assignBooking(state, "booking_plumbing_pending", "worker_plumb_2");
  }, /Only verified workers/);
});
