const namesByStyle = {
  girl: {
    classic: ['Anaya', 'Saanvi', 'Diya', 'Meera', 'Ira', 'Kiara'],
    modern: ['Ayla', 'Ziva', 'Nyra', 'Myra', 'Tara', 'Rhea'],
    nature: ['Vanya', 'Ila', 'Aarini', 'Avni', 'Freesia', 'Lina'],
    spiritual: ['Aadhya', 'Ishani', 'Shrishti', 'Veda', 'Samaira', 'Bhakti']
  },
  boy: {
    classic: ['Arjun', 'Vihaan', 'Kabir', 'Aarav', 'Reyansh', 'Krish'],
    modern: ['Ayaan', 'Ivaan', 'Nivaan', 'Zoravar', 'Yuvan', 'Rian'],
    nature: ['Neel', 'Abeer', 'Rudra', 'Parth', 'Arnav', 'Vivaan'],
    spiritual: ['Atharv', 'Kiaan', 'Devansh', 'Ishaan', 'Vedant', 'Shaurya']
  },
  neutral: {
    classic: ['Aadi', 'Noor', 'Rishi', 'Shiv', 'Ari', 'Milan'],
    modern: ['Sky', 'Rey', 'Zen', 'Rio', 'Avery', 'Micah'],
    nature: ['River', 'Sage', 'Sunny', 'Ocean', 'Ash', 'Breeze'],
    spiritual: ['Om', 'Sai', 'Kairav', 'Tejas', 'Yogi', 'Divit']
  }
};

const list = document.getElementById('nameList');
const styleSelect = document.getElementById('style');
const vibeSelect = document.getElementById('vibe');
const startsWithInput = document.getElementById('startsWith');
const refreshButton = document.getElementById('refreshButton');

function pickNames(pool, count = 4) {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function getFilteredNames() {
  const style = styleSelect.value;
  const vibe = vibeSelect.value;
  const initial = startsWithInput.value.trim().toLowerCase();

  const allNames = namesByStyle[style][vibe];
  if (!initial) return allNames;

  const filtered = allNames.filter((name) => name.toLowerCase().startsWith(initial));
  return filtered.length ? filtered : allNames;
}

function renderNames() {
  const names = pickNames(getFilteredNames());
  list.innerHTML = '';

  names.forEach((name, index) => {
    const item = document.createElement('li');
    item.innerHTML = `<strong>${name}</strong><small>Idea ${index + 1}</small>`;
    list.appendChild(item);
  });
}

styleSelect.addEventListener('change', renderNames);
vibeSelect.addEventListener('change', renderNames);
startsWithInput.addEventListener('input', renderNames);
refreshButton.addEventListener('click', renderNames);

renderNames();
setInterval(renderNames, 4000);
