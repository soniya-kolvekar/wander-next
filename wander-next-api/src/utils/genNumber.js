function pad(num, size = 6) {
  return String(num).padStart(size, '0');
}

function makeBookingNumber(id) {
  const d = new Date();
  const ymd = d.toISOString().slice(0,10).replace(/-/g,'');
  return `WN-${ymd}-${pad(id,6)}`;
}

function makeRegistrationNumber(id) {
  const d = new Date();
  const ymd = d.toISOString().slice(0,10).replace(/-/g,'');
  return `WNREG-${ymd}-${pad(id,6)}`;
}

module.exports = { makeBookingNumber, makeRegistrationNumber };
