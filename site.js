'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const clampIndex = (index, count) => (index % count + count) % count;
const menu = $('#navigation');
const menuButton = $('.menu-btn');

function showMenu(state) {
  menu.classList.toggle('open', state);
  menuButton.setAttribute('aria-expanded', String(state));
  menuButton.setAttribute('aria-label', state ? 'Close menu' : 'Open menu');
  $('use', menuButton).setAttribute('href', 'icons.svg#' + (state ? 'x' : 'menu'));
}
menuButton.addEventListener('click', () => showMenu(!menu.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menuButton.contains(e.target) && menu.classList.contains('open')) showMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.topbar') && menu.classList.contains('open')) showMenu(false);
});
const menuLinks = $$('nav a');
const sections = $$('main > section');
function updateNav() {
  const line = $('.topbar').offsetHeight + Math.min(150, window.innerHeight * .22);
  const current = sections.filter(el => el.getBoundingClientRect().top <= line).pop() || sections[0];
  for (const a of menuLinks) {
    if (a.hash === '#' + current.id) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
}
let scrolling = false;
window.addEventListener('scroll', () => {
  if (scrolling) return;
  scrolling = true;
  requestAnimationFrame(() => { updateNav(); scrolling = false; });
}, {passive:true});
window.addEventListener('resize', () => {
  if (window.innerWidth > 950) showMenu(false);
  updateNav();
});
updateNav();

const slides = [
  ['Your event.', 'Our game.', $('.intro').textContent],
  ['Full focus.', 'Fair play.', 'We prepare draws, coordinate umpires and track scores so players can focus on the next point.'],
  ['Last point.', 'Big moment.', 'From confirming the final score to presenting medals, we make time to celebrate the people on court.']
];
const scenes = $$('.scene');
const steps = $$('.step');
let currentSlide = 0;
function setSlide(n) {
  currentSlide = clampIndex(n, slides.length);
  const [first, second, description] = slides[currentSlide];
  $('h1 span').textContent = first;
  $('h1 em').textContent = second;
  $('.intro').textContent = description;
  scenes.forEach((scene,i) => {
    const active = i === currentSlide;
    scene.classList.toggle('active', active);
    scene.setAttribute('aria-hidden', String(!active));
    steps[i].classList.toggle('is-active', active);
    steps[i].setAttribute('aria-pressed', String(active));
  });
}
function carouselKeys(el, callback) {
  let start;
  el.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  el.addEventListener('touchend', e => {
    if (!start || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6) callback(dx>0 ? -1 : 1);
    start = null;
  }, {passive:true});
  el.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      callback(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
}
steps.forEach((step,i) => step.addEventListener('click', () => setSlide(i)));
$$('[data-slide]').forEach(button => button.addEventListener('click', () => setSlide(currentSlide + Number(button.dataset.slide))));
carouselKeys($('.hero'), direction => setSlide(currentSlide + direction));

function toggleGrid(button, lessLabel) {
  const group = document.getElementById(button.getAttribute('aria-controls'));
  const initialLabel = $('span',button).textContent;
  button.addEventListener('click', () => {
    group.hidden = !group.hidden;
    button.setAttribute('aria-expanded', String(!group.hidden));
    $('span',button).textContent = group.hidden ? initialLabel : lessLabel;
    if (!group.hidden && window.innerWidth <= 740) {
      group.scrollIntoView({block:'start'});
      $('button',group).focus({preventScroll:true});
    }
  });
}
toggleGrid($('#show-services'), 'Show Less');
toggleGrid($('#show-photos'), 'Show Less');

const services = [
  ['Hosting an open tournament? We organise singles and doubles draws around your categories, player numbers and available courts.',
    'Category planning and entry lists', 'Seeding, fixtures and court allocation', 'Match officials and final results'],
  ['Bring colleagues together for a company sports day or an inter-company league. We can build teams that give new players and experienced competitors court time.',
    'Team lists and playing order', 'Group matches and knockout rounds', 'Team standings and presentations'],
  ['We work with sports coordinators to plan an inter-school cup or a college competition that fits your timetable.',
    'Age groups and player categories', 'Reporting times for each institution', 'Court supervision and result sheets'],
  ['Give club members or academy players a competition suited to their level. We can plan a single-day meet or a league over several weekends.',
    'Groups by playing level', 'Singles, doubles and team formats', 'Standings and play-off fixtures'],
  ['Already have a venue and a player list? Bring us in for the match-day work, from court calls to checking the final score.',
    'Umpire assignments and briefings', 'Score sheets and draw updates', 'Court calls and schedule changes'],
  ['Give players and partners a place in the closing ceremony. We coordinate the details with your venue and your team.',
    'Court signage and sponsor placement', 'Trophies, medals and certificates', 'Presentation order and winner lists']
];
const detail = $('#detail');
const eventType = $('#event-type');
$$('.service').forEach(card => {
  card.addEventListener('click', () => {
    const i = Number(card.dataset.service);
    const [summary, ...points] = services[i];
    $('.detail-photo',detail).src = $('img',card).src;
    $('#detail-title').textContent = $('.display',card).textContent;
    $('p',detail).textContent = summary;
    $('ul',detail).replaceChildren(...points.map(point => {
      const li = document.createElement('li');
      li.textContent = point;
      return li;
    }));
    $('a',detail).onclick = () => {
      eventType.value = $('#detail-title').textContent;
      eventType.dispatchEvent(new Event('input', {bubbles:true}));
      detail.close();
    };
    detail.showModal();
    detail.scrollTop = 0;
  });
});
$$('dialog').forEach(modal => {
  $('.close',modal).addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const {top,left,bottom,right} = modal.getBoundingClientRect();
    if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) modal.close();
  });
});

const stagePhotos = [
  ['team-3', 'Planning the schedule beside the courts'],
  ['court-0', 'Badminton arena ready for the tournament'],
  ['court-2', 'Shuttlecock on a marked court'],
  ['team-2', 'Umpire officiating a match'],
  ['court-4', 'Medals and cup for the winners']
];
const stages = $$('.stages details');
stages.forEach((detail,i) => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    stages.forEach(other => { if (other!==detail) other.open=false; });
    $('#stage-photo').src = 'images/' + stagePhotos[i][0] + '.webp';
    $('#stage-photo').alt = stagePhotos[i][1];
  });
});

const lightbox = $('#lightbox');
const photos = $$('.photos img');
let photo = 0;
function showPhoto(i) {
  photo = clampIndex(i,photos.length);
  const source = photos[photo];
  $('img', lightbox).src = source.src;
  $('img', lightbox).alt = source.alt;
  $('.viewer-controls span').textContent = (photo + 1) + ' / ' + photos.length;
  $('.viewer-controls p').textContent = source.alt;
}
photos.forEach((image,i) => image.parentElement.addEventListener('click', () => {
  showPhoto(i);
  lightbox.showModal();
}));
$('.prev',lightbox).addEventListener('click',()=>showPhoto(photo-1));
$('.next',lightbox).addEventListener('click',()=>showPhoto(photo+1));
carouselKeys(lightbox, direction => showPhoto(photo+direction));

const form = $('#enquiry');
const draft = $('#draft');
const manual = $('#manual');
const copy = $('#copy');
function compose() {
  const data = new FormData(form);
  return [
    'Hello Athlify Sports,',
    'My name is ' + data.get('name').trim() + '. I’d like to discuss a badminton event.',
    'City: ' + data.get('city').trim(),
    'Service: ' + data.get('type'),
    data.get('message').trim(),
    'Could you share availability and a quote?'
  ].filter(Boolean).join('\n');
}
form.addEventListener('input',() => {
  draft.hidden = true;
  manual.hidden = true;
  $('span',copy).textContent = 'Copy message';
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const text = encodeURIComponent(compose());
  draft.hidden = false;
  if (e.submitter?.value === 'email') {
    const subject = encodeURIComponent('Badminton event enquiry · ' + eventType.value);
    location.href = 'mailto:veeruyadav66721@gmail.com?subject=' + subject + '&body=' + text;
  } else {
    window.open('https://wa.me/919958152557?text=' + text, '_blank','noopener,noreferrer');
  }
});
copy.addEventListener('click',async () => {
  try {
    await navigator.clipboard.writeText(compose());
    $('span',copy).textContent = 'Copied';
  } catch {
    manual.value = compose();
    manual.hidden = false;
    manual.focus();
    manual.select();
    $('span',copy).textContent = 'Select and copy below';
  }
});
