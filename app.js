// Base de datos de rutas reales en Colombia centradas en Barranquilla (BAQ)
const CITIES = {
  BOG: { name: 'Bogotá', iata: 'BOG', durationMin: 92 },
  MDE: { name: 'Medellín', iata: 'MDE', durationMin: 75 },
  CLO: { name: 'Cali', iata: 'CLO', durationMin: 102 },
  ADZ: { name: 'San Andrés', iata: 'ADZ', durationMin: 105 },
  BGA: { name: 'Bucaramanga', iata: 'BGA', durationMin: 70 },
  PEI: { name: 'Pereira', iata: 'PEI', durationMin: 90 },
  CUC: { name: 'Cúcuta', iata: 'CUC', durationMin: 75 },
  MTR: { name: 'Montería', iata: 'MTR', durationMin: 55 }
};

const DAYS = [
  // Diciembre 2026
  { id: '2026-12-26', month: '2026-12', label: '26 dic', full: 'Sábado 26 de diciembre' },
  { id: '2026-12-28', month: '2026-12', label: '28 dic', full: 'Lunes 28 de diciembre' },
  { id: '2026-12-30', month: '2026-12', label: '30 dic', full: 'Miércoles 30 de diciembre' },
  // Enero 2027
  { id: '2027-01-04', month: '2027-01', label: '04 ene', full: 'Lunes 4 de enero' },
  { id: '2027-01-12', month: '2027-01', label: '12 ene', full: 'Martes 12 de enero' },
  { id: '2027-01-18', month: '2027-01', label: '18 ene', full: 'Lunes 18 de enero' },
  { id: '2027-01-23', month: '2027-01', label: '23 ene', full: 'Sábado 23 de enero' },
  { id: '2027-01-28', month: '2027-01', label: '28 ene', full: 'Jueves 28 de enero' },
  // Febrero 2027 (incluye Carnaval de Barranquilla)
  { id: '2027-02-03', month: '2027-02', label: '03 feb', full: 'Miércoles 3 de febrero' },
  { id: '2027-02-08', month: '2027-02', label: '08 feb', full: 'Lunes 8 de febrero' },
  { id: '2027-02-14', month: '2027-02', label: '14 feb', full: 'Domingo 14 de febrero' },
  { id: '2027-02-20', month: '2027-02', label: '20 feb', full: 'Sábado 20 de febrero' },
  { id: '2027-02-25', month: '2027-02', label: '25 feb', full: 'Jueves 25 de febrero' },
  // Marzo 2027
  { id: '2027-03-03', month: '2027-03', label: '03 mar', full: 'Miércoles 3 de marzo' },
  { id: '2027-03-09', month: '2027-03', label: '09 mar', full: 'Martes 9 de marzo' },
  { id: '2027-03-15', month: '2027-03', label: '15 mar', full: 'Lunes 15 de marzo' },
  { id: '2027-03-21', month: '2027-03', label: '21 mar', full: 'Domingo 21 de marzo' },
  { id: '2027-03-26', month: '2027-03', label: '26 mar', full: 'Viernes 26 de marzo' }
];

// Tarifas simuladas realistas en COP (por trayecto) hacia y desde BAQ en los próximos 3 meses
const FLIGHTS = [
  // === DICIEMBRE 2026 ===
  { id: 'F01', dir: 'to-baq', city: 'BOG', airline: 'Wingo', dep: '06:15', arr: '07:45', stops: 0, baggage: false, day: '2026-12-28', price: 114900, avgPrice: 179000 },
  { id: 'F02', dir: 'to-baq', city: 'BOG', airline: 'LATAM', dep: '17:20', arr: '18:55', stops: 0, baggage: true, day: '2026-12-30', price: 158000, avgPrice: 225000 },
  { id: 'F03', dir: 'to-baq', city: 'MDE', airline: 'Wingo', dep: '19:30', arr: '20:45', stops: 0, baggage: false, day: '2026-12-28', price: 129000, avgPrice: 175000 },
  { id: 'F04', dir: 'to-baq', city: 'BGA', airline: 'Clic', dep: '10:30', arr: '11:40', stops: 0, baggage: true, day: '2026-12-26', price: 156000, avgPrice: 215000 },
  { id: 'F05', dir: 'from-baq', city: 'BOG', airline: 'Wingo', dep: '20:10', arr: '21:42', stops: 0, baggage: false, day: '2026-12-28', price: 124900, avgPrice: 184000 },
  { id: 'F06', dir: 'from-baq', city: 'MDE', airline: 'Wingo', dep: '08:50', arr: '10:05', stops: 0, baggage: false, day: '2026-12-28', price: 119900, avgPrice: 174000 },
  { id: 'F07', dir: 'from-baq', city: 'ADZ', airline: 'Wingo', dep: '11:20', arr: '13:05', stops: 0, baggage: false, day: '2026-12-30', price: 174900, avgPrice: 259000 },

  // === ENERO 2027 ===
  { id: 'F08', dir: 'to-baq', city: 'BOG', airline: 'JetSMART', dep: '13:40', arr: '15:10', stops: 0, baggage: false, day: '2027-01-12', price: 109900, avgPrice: 178000 },
  { id: 'F09', dir: 'to-baq', city: 'MDE', airline: 'JetSMART', dep: '07:10', arr: '08:25', stops: 0, baggage: false, day: '2027-01-18', price: 112900, avgPrice: 169000 },
  { id: 'F10', dir: 'to-baq', city: 'MDE', airline: 'Avianca', dep: '11:15', arr: '12:30', stops: 0, baggage: true, day: '2027-01-04', price: 164000, avgPrice: 210000 },
  { id: 'F11', dir: 'to-baq', city: 'CLO', airline: 'Wingo', dep: '08:20', arr: '10:02', stops: 0, baggage: false, day: '2027-01-23', price: 149900, avgPrice: 219000 },
  { id: 'F12', dir: 'to-baq', city: 'CUC', airline: 'Clic', dep: '07:50', arr: '09:05', stops: 0, baggage: true, day: '2027-01-04', price: 168000, avgPrice: 220000 },
  { id: 'F13', dir: 'to-baq', city: 'MTR', airline: 'Clic', dep: '12:15', arr: '13:10', stops: 0, baggage: true, day: '2027-01-28', price: 139000, avgPrice: 185000 },
  { id: 'F14', dir: 'from-baq', city: 'BOG', airline: 'JetSMART', dep: '06:00', arr: '07:32', stops: 0, baggage: false, day: '2027-01-12', price: 108900, avgPrice: 178000 },
  { id: 'F15', dir: 'from-baq', city: 'MDE', airline: 'JetSMART', dep: '18:05', arr: '19:20', stops: 0, baggage: false, day: '2027-01-04', price: 127500, avgPrice: 180000 },
  { id: 'F16', dir: 'from-baq', city: 'CLO', airline: 'Wingo', dep: '10:45', arr: '12:27', stops: 0, baggage: false, day: '2027-01-18', price: 142900, avgPrice: 215000 },
  { id: 'F17', dir: 'from-baq', city: 'PEI', airline: 'Avianca', dep: '18:50', arr: '20:20', stops: 0, baggage: true, day: '2027-01-28', price: 179000, avgPrice: 240000 },

  // === FEBRERO 2027 ===
  { id: 'F18', dir: 'to-baq', city: 'BOG', airline: 'Wingo', dep: '05:50', arr: '07:22', stops: 0, baggage: false, day: '2027-02-03', price: 118900, avgPrice: 195000 },
  { id: 'F19', dir: 'to-baq', city: 'BOG', airline: 'Avianca', dep: '09:30', arr: '11:02', stops: 0, baggage: true, day: '2027-02-08', price: 199900, avgPrice: 265000 },
  { id: 'F20', dir: 'to-baq', city: 'MDE', airline: 'Wingo', dep: '15:40', arr: '16:55', stops: 0, baggage: false, day: '2027-02-20', price: 116900, avgPrice: 179000 },
  { id: 'F21', dir: 'to-baq', city: 'ADZ', airline: 'Wingo', dep: '14:05', arr: '15:50', stops: 0, baggage: false, day: '2027-02-25', price: 169900, avgPrice: 259000 },
  { id: 'F22', dir: 'to-baq', city: 'PEI', airline: 'Avianca', dep: '16:40', arr: '18:10', stops: 0, baggage: true, day: '2027-02-14', price: 184000, avgPrice: 245000 },
  { id: 'F23', dir: 'from-baq', city: 'BOG', airline: 'LATAM', dep: '14:25', arr: '15:58', stops: 0, baggage: true, day: '2027-02-03', price: 154000, avgPrice: 229000 },
  { id: 'F24', dir: 'from-baq', city: 'MDE', airline: 'JetSMART', dep: '09:15', arr: '10:30', stops: 0, baggage: false, day: '2027-02-20', price: 114900, avgPrice: 176000 },
  { id: 'F25', dir: 'from-baq', city: 'ADZ', airline: 'LATAM', dep: '09:15', arr: '12:40', stops: 1, baggage: true, day: '2027-02-14', price: 219000, avgPrice: 310000 },
  { id: 'F26', dir: 'from-baq', city: 'BGA', airline: 'Clic', dep: '15:30', arr: '16:40', stops: 0, baggage: true, day: '2027-02-25', price: 149000, avgPrice: 210000 },

  // === MARZO 2027 ===
  { id: 'F27', dir: 'to-baq', city: 'BOG', airline: 'JetSMART', dep: '06:30', arr: '08:00', stops: 0, baggage: false, day: '2027-03-03', price: 98900, avgPrice: 172000 },
  { id: 'F28', dir: 'to-baq', city: 'BOG', airline: 'Wingo', dep: '18:45', arr: '20:15', stops: 0, baggage: false, day: '2027-03-15', price: 104900, avgPrice: 175000 },
  { id: 'F29', dir: 'to-baq', city: 'MDE', airline: 'JetSMART', dep: '10:20', arr: '11:35', stops: 0, baggage: false, day: '2027-03-09', price: 99900, avgPrice: 168000 },
  { id: 'F30', dir: 'to-baq', city: 'CLO', airline: 'Wingo', dep: '08:10', arr: '09:52', stops: 0, baggage: false, day: '2027-03-21', price: 134900, avgPrice: 212000 },
  { id: 'F31', dir: 'to-baq', city: 'ADZ', airline: 'Wingo', dep: '13:30', arr: '15:15', stops: 0, baggage: false, day: '2027-03-26', price: 159900, avgPrice: 255000 },
  { id: 'F32', dir: 'to-baq', city: 'BGA', airline: 'Clic', dep: '11:00', arr: '12:10', stops: 0, baggage: true, day: '2027-03-09', price: 145000, avgPrice: 205000 },
  { id: 'F33', dir: 'from-baq', city: 'BOG', airline: 'Wingo', dep: '07:15', arr: '08:47', stops: 0, baggage: false, day: '2027-03-03', price: 99900, avgPrice: 174000 },
  { id: 'F34', dir: 'from-baq', city: 'BOG', airline: 'LATAM', dep: '16:10', arr: '17:42', stops: 0, baggage: true, day: '2027-03-21', price: 146000, avgPrice: 220000 },
  { id: 'F35', dir: 'from-baq', city: 'MDE', airline: 'Wingo', dep: '13:05', arr: '14:20', stops: 0, baggage: false, day: '2027-03-15', price: 102900, avgPrice: 169000 },
  { id: 'F36', dir: 'from-baq', city: 'CLO', airline: 'Wingo', dep: '17:40', arr: '19:22', stops: 0, baggage: false, day: '2027-03-26', price: 138900, avgPrice: 215000 },
  { id: 'F37', dir: 'from-baq', city: 'MTR', airline: 'Clic', dep: '14:00', arr: '14:55', stops: 0, baggage: true, day: '2027-03-09', price: 129000, avgPrice: 185000 }
];

const AIRLINE_URLS = {
  Wingo: 'https://www.wingo.com/',
  JetSMART: 'https://jetsmart.com/co/es/',
  LATAM: 'https://www.latamairlines.com/co/es',
  Avianca: 'https://www.avianca.com/es/',
  Clic: 'https://clicair.co/'
};

function buildFlightLinks(f) {
  const city = CITIES[f.city];
  const fromIata = state.direction === 'to-baq' ? city.iata : 'BAQ';
  const toIata = state.direction === 'to-baq' ? 'BAQ' : city.iata;
  const query = `Flights from ${fromIata} to ${toIata} on ${f.day}${state.tripType === 'oneway' ? ' oneway' : ''}`;
  return {
    airlineUrl: AIRLINE_URLS[f.airline] || 'https://www.google.com/travel/flights',
    googleFlightsUrl: `https://www.google.com/travel/flights?q=${encodeURIComponent(query)}`
  };
}

// Estado global de la búsqueda automática
const state = {
  direction: 'to-baq', // 'to-baq' | 'from-baq'
  city: 'ALL',
  month: 'ALL', // 'ALL' | '2026-12' | '2027-01' | '2027-02' | '2027-03'
  tripType: 'oneway',
  passengers: 1,
  maxBudget: 9999999,
  selectedDay: null,
  directOnly: false,
  baggageOnly: false,
  airline: 'ALL',
  sortBy: 'price-asc'
};

// Utilidades de formato
const formatCOP = (value) => {
  return '$ ' + Math.round(value).toLocaleString('es-CO');
};

const formatDuration = (minutes, stops) => {
  const total = stops > 0 ? minutes + 55 : minutes;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${h}h ${m.toString().padStart(2, '0')}m`;
};

const getSavingsPct = (flight) => {
  return Math.round(((flight.avgPrice - flight.price) / flight.avgPrice) * 100);
};

// Elementos del DOM
const els = {
  dirTabs: document.querySelectorAll('.dir-tab'),
  swapBtn: document.getElementById('swap-dir-btn'),
  citySelect: document.getElementById('city-select'),
  originLabel: document.getElementById('origin-label'),
  baqLabel: document.getElementById('baq-label'),
  routeVisual: document.querySelector('.route-visual'),
  chips: document.querySelectorAll('.chip'),
  monthSelect: document.getElementById('month-select'),
  monthPills: document.querySelectorAll('#month-pills .pill'),
  tripType: document.getElementById('trip-type'),
  passengers: document.getElementById('passengers'),
  maxBudget: document.getElementById('max-budget'),
  matchSummary: document.getElementById('match-summary'),
  heroMinPrice: document.getElementById('hero-min-price'),
  radarTitle: document.getElementById('radar-title'),
  featuredDeals: document.getElementById('featured-deals'),
  resultsHeading: document.getElementById('results-heading'),
  sortSelect: document.getElementById('sort-select'),
  dateBars: document.getElementById('date-bars'),
  resetDayBtn: document.getElementById('reset-day-btn'),
  directOnly: document.getElementById('direct-only'),
  baggageOnly: document.getElementById('baggage-only'),
  airlinePills: document.querySelectorAll('#airline-pills .pill'),
  resultsList: document.getElementById('results-list'),
  scrollResultsBtn: document.getElementById('scroll-results-btn'),
  alertForm: document.getElementById('alert-form'),
  alertFeedback: document.getElementById('alert-feedback'),
  modal: document.getElementById('flight-modal'),
  closeModalBtn: document.getElementById('close-modal-btn'),
  modalAirline: document.getElementById('modal-airline'),
  modalTitle: document.getElementById('modal-title'),
  modalBody: document.getElementById('modal-body'),
  modalAlertBtn: document.getElementById('modal-alert-btn'),
  modalGoogleBtn: document.getElementById('modal-google-btn'),
  modalBookBtn: document.getElementById('modal-book-btn')
};

function getMultiplier() {
  const tripMult = state.tripType === 'roundtrip' ? 1.92 : 1;
  return tripMult * state.passengers;
}

function getFilteredFlights(ignoreDay = false) {
  const mult = getMultiplier();
  return FLIGHTS.filter((f) => {
    if (f.dir !== state.direction) return false;
    if (state.city !== 'ALL' && f.city !== state.city) return false;
    if (state.month !== 'ALL' && !f.day.startsWith(state.month)) return false;
    if (state.directOnly && f.stops > 0) return false;
    if (state.baggageOnly && !f.baggage) return false;
    if (state.airline !== 'ALL' && f.airline !== state.airline) return false;
    if (!ignoreDay && state.selectedDay && f.day !== state.selectedDay) return false;
    if (f.price * mult > state.maxBudget * state.passengers * (state.tripType === 'roundtrip' ? 2 : 1)) {
      return false;
    }
    return true;
  });
}

function sortFlights(list) {
  return [...list].sort((a, b) => {
    if (state.sortBy === 'price-asc') return a.price - b.price;
    if (state.sortBy === 'duration-asc') {
      const da = CITIES[a.city].durationMin + (a.stops ? 55 : 0);
      const db = CITIES[b.city].durationMin + (b.stops ? 55 : 0);
      return da - db;
    }
    if (state.sortBy === 'departure-asc') return a.dep.localeCompare(b.dep);
    if (state.sortBy === 'savings-desc') return getSavingsPct(b) - getSavingsPct(a);
    return 0;
  });
}

function renderDirectionUI() {
  const isToBaq = state.direction === 'to-baq';
  els.dirTabs.forEach((tab) => {
    const active = tab.dataset.direction === state.direction;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  if (isToBaq) {
    els.originLabel.textContent = 'Origen en Colombia';
    els.baqLabel.textContent = 'Destino principal';
    els.radarTitle.textContent = 'Chollos detectados hacia Barranquilla';
  } else {
    els.originLabel.textContent = 'Destino en Colombia';
    els.baqLabel.textContent = 'Origen principal';
    els.radarTitle.textContent = 'Chollos detectados desde Barranquilla';
  }

  const cityLabel = state.city === 'ALL' ? 'toda Colombia' : CITIES[state.city].name;
  els.resultsHeading.textContent = isToBaq
    ? `Vuelos baratos hacia Barranquilla desde ${cityLabel}`
    : `Vuelos baratos desde Barranquilla hacia ${cityLabel}`;
}

function renderFeaturedDeals() {
  const dirFlights = FLIGHTS.filter((f) => f.dir === state.direction)
    .sort((a, b) => a.price - b.price)
    .slice(0, 4);

  const mult = getMultiplier();
  if (dirFlights.length > 0) {
    els.heroMinPrice.textContent = formatCOP(dirFlights[0].price);
  }

  els.featuredDeals.innerHTML = dirFlights
    .map((f) => {
      const city = CITIES[f.city];
      const routeText = state.direction === 'to-baq' ? `${city.iata} → BAQ` : `BAQ → ${city.iata}`;
      const savings = getSavingsPct(f);
      const dayObj = DAYS.find((d) => d.id === f.day);
      return `
        <button type="button" class="deal-card" data-deal-city="${f.city}">
          <div class="deal-top">
            <span class="deal-route">${routeText}</span>
            <span class="deal-tag">-${savings}% hoy</span>
          </div>
          <div class="deal-city">${city.name}</div>
          <div class="deal-meta">${f.airline} · ${dayObj ? dayObj.label : f.day} · ${f.stops === 0 ? 'Directo' : '1 escala'}</div>
          <div class="deal-price-row">
            <span class="deal-price">${formatCOP(f.price * mult)}</span>
            <span class="deal-save">Ver ruta →</span>
          </div>
        </button>
      `;
    })
    .join('');

  els.featuredDeals.querySelectorAll('.deal-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.city = card.dataset.dealCity;
      els.citySelect.value = state.city;
      syncChips();
      updateAll();
      document.getElementById('resultados').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function renderDateBars() {
  const baseFlights = getFilteredFlights(true);
  const mult = getMultiplier();
  const visibleDays = state.month === 'ALL' ? DAYS : DAYS.filter((d) => d.month === state.month);

  const dayPrices = visibleDays.map((d) => {
    const matches = baseFlights.filter((f) => f.day === d.id);
    const min = matches.length ? Math.min(...matches.map((m) => m.price)) : null;
    return { ...d, min };
  });

  const validPrices = dayPrices.filter((d) => d.min !== null).map((d) => d.min);
  const globalMin = validPrices.length ? Math.min(...validPrices) : 0;
  const globalMax = validPrices.length ? Math.max(...validPrices) : 1;

  els.resetDayBtn.classList.toggle('is-hidden', !state.selectedDay);

  els.dateBars.innerHTML = dayPrices
    .map((d) => {
      if (d.min === null) {
        return `
          <button type="button" class="date-bar-btn" disabled>
            <span class="bar-price">—</span>
            <span class="bar-fill" style="height: 12px; opacity: 0.25;"></span>
            <span class="bar-day">${d.label}</span>
          </button>
        `;
      }
      const ratio = globalMax === globalMin ? 0.5 : (d.min - globalMin) / (globalMax - globalMin);
      const heightPx = Math.round(24 + (1 - ratio) * 44);
      const isCheapest = d.min === globalMin;
      const isSelected = state.selectedDay === d.id;
      return `
        <button type="button"
          class="date-bar-btn ${isCheapest ? 'is-cheapest' : ''} ${isSelected ? 'is-selected' : ''}"
          data-day="${d.id}"
          aria-pressed="${isSelected}">
          <span class="bar-price">${formatCOP(d.min * mult)}</span>
          <span class="bar-fill" style="height: ${heightPx}px;"></span>
          <span class="bar-day">${d.label}</span>
        </button>
      `;
    })
    .join('');

  els.dateBars.querySelectorAll('.date-bar-btn[data-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const day = btn.dataset.day;
      state.selectedDay = state.selectedDay === day ? null : day;
      updateAll();
    });
  });
}

function renderResults() {
  const flights = sortFlights(getFilteredFlights(false));
  const mult = getMultiplier();
  const label = flights.length === 1 ? 'vuelo encontrado' : 'vuelos encontrados';
  els.matchSummary.innerHTML = `Búsqueda automática activa: <strong id="match-count">${flights.length}</strong> ${label}`;

  if (flights.length === 0) {
    els.resultsList.innerHTML = `
      <div class="empty-state">
        <h3>No hay vuelos con esa combinación exacta</h3>
        <p>Prueba ampliar tu presupuesto máximo, quitar el filtro de día o cambiar a todas las aerolíneas.</p>
        <button type="button" id="clear-filters-btn" class="btn-primary">Restablecer filtros</button>
      </div>
    `;
    document.getElementById('clear-filters-btn').addEventListener('click', () => {
      state.city = 'ALL';
      state.month = 'ALL';
      state.selectedDay = null;
      state.directOnly = false;
      state.baggageOnly = false;
      state.airline = 'ALL';
      state.maxBudget = 9999999;
      els.citySelect.value = 'ALL';
      els.maxBudget.value = '9999999';
      els.directOnly.checked = false;
      els.baggageOnly.checked = false;
      syncChips();
      syncMonthUI();
      syncAirlinePills();
      updateAll();
    });
    return;
  }

  const cheapestPrice = Math.min(...flights.map((f) => f.price));

  els.resultsList.innerHTML = flights
    .map((f) => {
      const city = CITIES[f.city];
      const fromIata = state.direction === 'to-baq' ? city.iata : 'BAQ';
      const toIata = state.direction === 'to-baq' ? 'BAQ' : city.iata;
      const fromName = state.direction === 'to-baq' ? city.name : 'Barranquilla';
      const toName = state.direction === 'to-baq' ? 'Barranquilla' : city.name;
      const dayObj = DAYS.find((d) => d.id === f.day);
      const isBest = f.price === cheapestPrice;
      const savings = getSavingsPct(f);

      return `
        <article class="flight-card ${isBest ? 'is-best' : ''}">
          <div class="flight-airline">
            <span class="airline-name">${f.airline}</span>
            <span class="deal-meta">${fromName} → ${toName} · ${dayObj ? dayObj.label : f.day}</span>
            <div class="flight-meta-badges">
              ${isBest ? '<span class="mini-badge best">Mejor precio</span>' : ''}
              <span class="mini-badge">${f.stops === 0 ? 'Directo' : '1 escala'}</span>
              <span class="mini-badge">${f.baggage ? 'Incluye 10 kg' : 'Morral personal'}</span>
            </div>
          </div>

          <div class="flight-timeline">
            <div class="time-block">
              <span class="time-big">${f.dep}</span>
              <span class="iata-sub">${fromIata}</span>
            </div>
            <div class="duration-track">
              <span>${formatDuration(city.durationMin, f.stops)}</span>
              <span class="track-line" aria-hidden="true"></span>
              <span>-${savings}% vs promedio</span>
            </div>
            <div class="time-block">
              <span class="time-big">${f.arr}</span>
              <span class="iata-sub">${toIata}</span>
            </div>
          </div>

          <div class="flight-price-col">
            <div class="price-amount">${formatCOP(f.price * mult)}</div>
            <div class="price-sub">${state.tripType === 'roundtrip' ? 'Ida y vuelta est.' : 'Por trayecto'} · ${state.passengers} pax</div>
          </div>

          <div class="flight-actions-col">
            <button type="button" class="btn-primary select-flight-btn" data-flight-id="${f.id}">
              Ver tarifa
            </button>
            <a href="${buildFlightLinks(f).googleFlightsUrl}" class="quick-link-ext" target="_blank" rel="noopener noreferrer">
              Buscar fecha en Google Flights ↗
            </a>
          </div>
        </article>
      `;
    })
    .join('');

  els.resultsList.querySelectorAll('.select-flight-btn').forEach((btn) => {
    btn.addEventListener('click', () => openFlightModal(btn.dataset.flightId));
  });
}

function openFlightModal(flightId) {
  const f = FLIGHTS.find((item) => item.id === flightId);
  if (!f) return;
  const city = CITIES[f.city];
  const mult = getMultiplier();
  const route = state.direction === 'to-baq' ? `${city.name} (${city.iata}) → Barranquilla (BAQ)` : `Barranquilla (BAQ) → ${city.name} (${city.iata})`;
  const dayObj = DAYS.find((d) => d.id === f.day);

  els.modalAirline.textContent = `${f.airline.toUpperCase()} · TARIFA DETECTADA`;
  els.modalTitle.textContent = route;
  els.modalBody.innerHTML = `
    <p><strong>Fecha:</strong> ${dayObj ? dayObj.full : f.day}</p>
    <p><strong>Horario:</strong> ${f.dep} – ${f.arr} (${formatDuration(city.durationMin, f.stops)}, ${f.stops === 0 ? 'Vuelo directo' : '1 escala'})</p>
    <p><strong>Equipaje:</strong> ${f.baggage ? 'Incluye artículo personal + equipaje de mano de 10 kg' : 'Tarifa básica con artículo personal'}</p>
    <p><strong>Total estimado (${state.passengers} pasajero/s):</strong> <span class="mono" style="font-weight:700; color: var(--accent-sol);">${formatCOP(f.price * mult)} COP</span></p>
  `;
  const links = buildFlightLinks(f);
  els.modalGoogleBtn.href = links.googleFlightsUrl;
  els.modalBookBtn.href = links.airlineUrl;
  els.modalBookBtn.textContent = `Ir a ${f.airline} ↗`;

  els.modal.classList.remove('is-hidden');

  els.modalAlertBtn.onclick = () => {
    document.getElementById('alert-direction').value = state.direction;
    document.getElementById('alert-city').value = f.city;
    document.getElementById('alert-price').value = Math.max(80000, f.price - 15000);
    els.modal.classList.add('is-hidden');
    document.getElementById('alertas').scrollIntoView({ behavior: 'smooth' });
  };
}

function syncChips() {
  els.chips.forEach((c) => {
    c.classList.toggle('is-active', c.dataset.city === state.city);
  });
}

function syncAirlinePills() {
  els.airlinePills.forEach((p) => {
    p.classList.toggle('is-active', p.dataset.airline === state.airline);
  });
}

function syncMonthUI() {
  els.monthSelect.value = state.month;
  els.monthPills.forEach((p) => {
    p.classList.toggle('is-active', p.dataset.month === state.month);
  });
}

function updateAll() {
  renderDirectionUI();
  renderFeaturedDeals();
  renderDateBars();
  renderResults();
}

// Eventos
els.dirTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    state.direction = tab.dataset.direction;
    state.selectedDay = null;
    updateAll();
  });
});

els.swapBtn.addEventListener('click', () => {
  state.direction = state.direction === 'to-baq' ? 'from-baq' : 'to-baq';
  state.selectedDay = null;
  updateAll();
});

els.citySelect.addEventListener('change', (e) => {
  state.city = e.target.value;
  state.selectedDay = null;
  syncChips();
  updateAll();
});

els.chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    state.city = chip.dataset.city;
    els.citySelect.value = state.city;
    state.selectedDay = null;
    syncChips();
    updateAll();
  });
});

els.monthSelect.addEventListener('change', (e) => {
  state.month = e.target.value;
  state.selectedDay = null;
  syncMonthUI();
  updateAll();
});

els.monthPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    state.month = pill.dataset.month;
    state.selectedDay = null;
    syncMonthUI();
    updateAll();
  });
});

els.tripType.addEventListener('change', (e) => {
  state.tripType = e.target.value;
  updateAll();
});

els.passengers.addEventListener('change', (e) => {
  state.passengers = Number(e.target.value);
  updateAll();
});

els.maxBudget.addEventListener('change', (e) => {
  state.maxBudget = Number(e.target.value);
  updateAll();
});

els.sortSelect.addEventListener('change', (e) => {
  state.sortBy = e.target.value;
  renderResults();
});

els.resetDayBtn.addEventListener('click', () => {
  state.selectedDay = null;
  updateAll();
});

els.directOnly.addEventListener('change', (e) => {
  state.directOnly = e.target.checked;
  updateAll();
});

els.baggageOnly.addEventListener('change', (e) => {
  state.baggageOnly = e.target.checked;
  updateAll();
});

els.airlinePills.forEach((pill) => {
  pill.addEventListener('click', () => {
    state.airline = pill.dataset.airline;
    syncAirlinePills();
    updateAll();
  });
});

els.scrollResultsBtn.addEventListener('click', () => {
  document.getElementById('resultados').scrollIntoView({ behavior: 'smooth' });
});

els.closeModalBtn.addEventListener('click', () => {
  els.modal.classList.add('is-hidden');
});

els.modal.addEventListener('click', (e) => {
  if (e.target === els.modal) els.modal.classList.add('is-hidden');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !els.modal.classList.contains('is-hidden')) {
    els.modal.classList.add('is-hidden');
  }
});

els.alertForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const dir = document.getElementById('alert-direction').value;
  const city = document.getElementById('alert-city').value;
  const price = Number(document.getElementById('alert-price').value);
  const contact = document.getElementById('alert-contact').value.trim();

  if (!contact) return;

  const routeLabel = dir === 'to-baq' ? `${CITIES[city].name} → Barranquilla` : `Barranquilla → ${CITIES[city].name}`;
  els.alertFeedback.textContent = `Alerta activa para ${routeLabel} por debajo de ${formatCOP(price)} COP. Notificaremos a ${contact}.`;
  els.alertForm.reset();
});

// Inicializar búsqueda automática al cargar
updateAll();
