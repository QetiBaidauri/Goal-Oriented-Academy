let activePanel = null;

function selectPanel(side) {
  if (activePanel === side) return;
  activePanel = side;

  const panelMma  = document.getElementById('panelMma');
  const panelProg = document.getElementById('panelProg');
  const divider   = document.getElementById('regDivider');

  if (side === 'mma') {
    panelMma.classList.add('expanded');   panelMma.classList.remove('shrunk');
    panelProg.classList.add('shrunk');    panelProg.classList.remove('expanded');
    document.getElementById('mmaLabel').style.color  = '#ef4444';
    document.getElementById('progLabel').style.color = '';
    divider.style.background = 'rgba(239,68,68,.5)';
  } else {
    panelProg.classList.add('expanded');  panelProg.classList.remove('shrunk');
    panelMma.classList.add('shrunk');     panelMma.classList.remove('expanded');
    document.getElementById('progLabel').style.color = '#22c55e';
    document.getElementById('mmaLabel').style.color  = '';
    divider.style.background = 'rgba(34,197,94,.5)';
  }
}

function closePanel(e) {
  e.stopPropagation();
  resetPanels();
}

function resetPanels() {
  activePanel = null;
  ['panelMma','panelProg'].forEach(id => {
    document.getElementById(id).classList.remove('expanded','shrunk');
  });
  document.getElementById('mmaLabel').style.color  = '';
  document.getElementById('progLabel').style.color = '';
  document.getElementById('regDivider').style.background = '';
  ['mmaName','mmaSurname','mmaPhone','mmaMsg','progName','progSurname','progPhone','progMsg'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  ['mmaNameErr','mmaSurnameErr','mmaPhoneErr','progNameErr','progSurnameErr','progPhoneErr'].forEach(id => {
    const el = document.getElementById(id); if (el) el.style.display = 'none';
  });
}

function submitForm(side) {
  const name    = document.getElementById(side + 'Name').value.trim();
  const surname = document.getElementById(side + 'Surname').value.trim();
  const phone   = document.getElementById(side + 'Phone').value.trim();
  let ok = true;

  const nameErr    = document.getElementById(side + 'NameErr');
  const surnameErr = document.getElementById(side + 'SurnameErr');
  const phoneErr   = document.getElementById(side + 'PhoneErr');

  nameErr.style.display    = name.length < 2   ? 'block' : 'none'; if (name.length < 2)   ok = false;
  surnameErr.style.display = surname.length < 2 ? 'block' : 'none'; if (surname.length < 2) ok = false;
  phoneErr.style.display   = phone.length < 9   ? 'block' : 'none'; if (phone.length < 9)   ok = false;

  if (!ok) return;

  const courseEl   = document.getElementById(side + 'Course');
  const campEl     = document.getElementById(side + 'Camp');
  const courseText = courseEl ? courseEl.options[courseEl.selectedIndex].text : '';
  const campText   = campEl && campEl.value ? campEl.options[campEl.selectedIndex].text : null;
  const msgEl      = document.getElementById(side + 'Msg');

  // Save to localStorage
  const data = {
    discipline: side === 'mma' ? 'MMA' : 'Programming',
    course: courseText,
    camp: campText || '',
    name, surname, phone,
    msg: msgEl ? msgEl.value.trim() : '',
    savedAt: new Date().toLocaleString('ka-GE')
  };
  localStorage.setItem('goa_reg_' + side, JSON.stringify(data));
  showSavedBanner();
  loadSavedInfo();

  const disciplineLabel = side === 'mma' ? 'MMA' : 'Programming';
  let desc = `${name}, ${disciplineLabel}-ზე (${courseText}) წარმატებით დარეგისტრირდით.`;
  if (campText) desc += ` ბანაკი: ${campText}.`;
  showToast('დარეგისტრირება წარმატებულია! 🎉', desc);
  resetPanels();
}

function clearSaved(side) {
  localStorage.removeItem('goa_reg_' + side);
  loadSavedInfo();
}

function loadSavedInfo() {
  ['mma','prog'].forEach(side => {
    const el   = document.getElementById(side + 'SavedInfo');
    const text = document.getElementById(side + 'SavedText');
    if (!el || !text) return;
    const raw = localStorage.getItem('goa_reg_' + side);
    if (raw) {
      try {
        const d = JSON.parse(raw);
        text.textContent = `${d.name} ${d.surname} | ${d.course}${d.camp ? ' | ' + d.camp : ''} | ${d.savedAt}`;
        el.classList.add('show');
      } catch(e) { el.classList.remove('show'); }
    } else {
      el.classList.remove('show');
    }
  });
}

function showSavedBanner() {
  const b = document.getElementById('savedBanner');
  if (!b) return;
  b.classList.add('show');
  setTimeout(() => b.classList.remove('show'), 3000);
}

function showToast(title, desc) {
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastDesc').textContent  = desc;
  const t = document.getElementById('toast');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4500);
}

document.addEventListener('DOMContentLoaded', loadSavedInfo);
