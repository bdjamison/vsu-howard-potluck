
const $ = id => document.getElementById(id);

const EVENTS = {
  'vsu-holiday-2026': {
    organization: 'VIRGINIA STATE UNIVERSITY ALUMNI ASSOCIATION • HOWARD COUNTY, MD',
    title: 'TROJANS GATHER',
    subtitle: 'Holiday Potluck 2026',
    date: 'Sunday, December 13 • 3:00–6:00 PM',
    location: 'Hosted at the home of VP LeMontre Taylor • Merriweather Pavilion Area — Detailed address shared privately',
    attendees: 40,
    primary: '#173C86',
    secondary: '#F47920',
    footer: 'VSU Alumni Association • Howard County, Maryland Chapter'
  },
  'kpl-holiday-2026': {
    organization: 'ALPHA PHI ALPHA FRATERNITY, INC. • KAPPA PHI LAMBDA CHAPTER',
    title: 'KAPPA PHI LAMBDA',
    subtitle: 'Holiday Dinner 2026',
    date: 'Saturday, December 19 • 6:00–10:00 PM',
    location: "The Shepherd's Home — Detailed address shared privately",
    attendees: 50,
    primary: '#111111',
    secondary: '#C5A253',
    footer: 'Alpha Phi Alpha Fraternity, Inc. • Kappa Phi Lambda Chapter'
  }
};

const eventId =
  new URLSearchParams(location.search).get('eventId') ||
  'vsu-holiday-2026';

const event = EVENTS[eventId];
let latest = [];
const isKpl = eventId === "kpl-holiday-2026";
const KPL_DISH_EXAMPLES = {
  protein: 'Baked ham, roasted turkey, fried chicken, smothered chicken, roast beef, fried fish',
  starch: 'Baked macaroni & cheese, candied yams, cornbread dressing, mashed potatoes, seasoned rice, potato salad',
  vegetable: 'Collard greens, string beans, cabbage, mustard greens, turnip greens, buttered corn',
  fruit: 'Fresh fruit trays, fruit salad, pineapple, grapes, strawberries, mixed berries',
  side: 'Deviled eggs, cornbread, dinner rolls, black-eyed peas, lima beans, pasta salad, cranberry sauce'
};

const el = (tag, cls, txt) => {
  const x = document.createElement(tag);
  if (cls) x.className = cls;
  if (txt !== undefined) x.textContent = String(txt);
  return x;
};

function applyEvent() {
  if (!event) {
    document.querySelector('main').textContent =
      'Event not found. Please check your event link.';
    return false;
  }

  document.title = `${event.title} — ${event.subtitle}`;

  const header = document.querySelector('header');
  const paragraphs = header.querySelectorAll('p');

  header.querySelector('.eyebrow').textContent =
    event.organization;

  header.querySelector('h1').textContent = event.title;
  if (paragraphs[0]) paragraphs[0].textContent = event.subtitle;
  if (paragraphs[1]) paragraphs[1].replaceChildren(el('strong', '', event.date));
  if (paragraphs[2]) paragraphs[2].textContent = event.location;

  header.style.backgroundColor = event.primary;
  header.style.borderBottom =
    `6px solid ${event.secondary}`;

  const intro =
    document.querySelector('#needs')
      .parentElement.querySelector('p.hint');

  intro.textContent =
    `We're planning for ${event.attendees} attendees. ` +
    'These counts show approved contributors, not servings. ' +
    'More contributors are always welcome; pending signups ' +
    'are shown separately.';

  $('servings').value = isKpl ? '' : String(event.attendees);
  const servingHint = document.querySelector('#servings')?.nextElementSibling;
  if (isKpl) {
    intro.textContent = 'Need inspiration? Here are some traditional holiday favorites. Other prepared dishes are always welcome!';
    const banner = el('div', '');
    Object.assign(banner.style, {background:'#151515',color:'#fff',border:'1px solid #C5A253',borderRadius:'12px',padding:'16px',margin:'12px 0'});
    const label = el('strong','','A MESSAGE FROM BROTHER SHEPHERD');
    Object.assign(label.style,{color:'#E5BD65',fontSize:'12px',letterSpacing:'.06em'});
    const headline = el('h3','','Come hungry. Bring a dish. Enjoy the fellowship!');
    headline.style.margin='8px 0';
    const message = el('p','','Our holiday dinner is always well attended, and people will be hungry! Brothers and guests are strongly encouraged to bring a prepared dish to share. Let’s make sure we have plenty of food for everyone.');
    message.style.margin='0 0 12px';
    const celebration = el('div','');
    Object.assign(celebration.style,{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'16px',borderTop:'1px solid #806B37',paddingTop:'12px'});
    const stat = el('div','');
    Object.assign(stat.style,{textAlign:'center',minWidth:'105px',color:'#E5BD65'});
    const count = el('div','','—'); count.id='kplUniqueCount';
    Object.assign(count.style,{fontSize:'38px',fontWeight:'800',lineHeight:'1.1'});
    const countLabel=el('div','','CONFIRMED CONTRIBUTORS'); countLabel.style.fontSize='10px';
    stat.append(count,countLabel);
    const encouragement=el('div',''); encouragement.style.flex='1 1 180px';
    const cheer=el('strong','','🎉 Brothers & Guests Stepping Up!');
    const detail=el('div','','Loading confirmed contributions…'); detail.id='kplUniqueMessage'; detail.style.marginTop='4px';
    encouragement.append(cheer,detail); const attendance=stat.cloneNode(true); attendance.firstChild.id='kplAttendanceCount'; attendance.lastChild.textContent='CONFIRMED ATTENDEES';
    celebration.append(attendance,stat,encouragement);
    banner.append(label,headline,message,celebration);
    const sponsors=el('div','');
    Object.assign(sponsors.style,{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%, 180px),1fr))',gap:'8px',marginBottom:'12px'});
    for(const [heading,description] of [['🥤 Beverages Covered','Courtesy of the Chapter'],['🍰 Desserts Covered','Sponsored by a local baker']]) {
      const tile=el('div',''); Object.assign(tile.style,{border:'1px solid #C5A253',borderRadius:'9px',padding:'10px 12px'});
      tile.append(el('strong','',heading),el('div','hint',description)); sponsors.append(tile);
    }
    intro.before(banner,sponsors);
  }
  if (servingHint && isKpl) servingHint.textContent = 'Enter the number of portions you plan to bring.';
  else if (servingHint) servingHint.textContent = `${event.attendees} is a planning suggestion, not a requirement. Coordinate quantities based on your dish.`;

  const footer = document.querySelector('footer');
  if (footer) footer.textContent = event.footer;

  const adminLink =
    document.querySelector('a[href="/admin.html"]');

  if (adminLink) {
    adminLink.href =
      `/admin.html?eventId=${encodeURIComponent(eventId)}`;
  }

  if (eventId === 'kpl-holiday-2026') {
    const note = document.querySelector('.note');
    if (note) note.textContent = 'Questions? Contact your chapter event organizer.';
    const verification = document.querySelector('#signup')?.previousElementSibling;
    if (verification) verification.textContent = 'Your signup will be reviewed by the chapter organizer. You will receive a text to confirm before approval.';
  }

  return true;
}

async function load() {
  try {
    const r = await fetch(
      `/api/potluck?eventId=${encodeURIComponent(eventId)}`,
      { cache: 'no-store' }
    );

    if (!r.ok) throw Error('Unable to load');

    const d = await r.json();
    latest = d.categories.filter(c => !isKpl || !['drink','dessert'].includes(c.id));

    if (isKpl) {
      const a=d.confirmedAttendees; $('kplAttendanceCount').textContent=Number.isInteger(a)&&a>=0?String(a):'—';
      const n=d.uniqueConfirmedContributors;
      $('kplUniqueCount').textContent=Number.isInteger(n)&&n>=0?String(n):'—';
      $('kplUniqueMessage').textContent=Number.isInteger(n)&&n>=0
        ? (n===0?'Be among the first to RSVP! Everyone is welcome, whether or not you bring a dish.':'Thank you to everyone who has signed up! Haven’t registered yet? Let us know you’re coming, with or without a dish.')
        : 'Join the celebration and sign up to bring a dish!';
    }
    const needs = $('needs');
    needs.replaceChildren();

    for (const c of latest) {
      if (isKpl) {
        const box = el('div', 'card');
        box.append(el('strong', '', `${c.icon} ${c.name}`), el('p', 'hint', `Examples: ${KPL_DISH_EXAMPLES[c.id] || 'Other dishes welcome'}.`), el('div', 'metric', `${c.approved} contributor(s) confirmed`));
        needs.append(box);
        continue;
      }
      const box = el('div', 'card');
      const top = el('div', 'cat-title');

      top.append(
        el('span', '', `${c.icon} ${c.name}`),
        el(
          'span',
          'status' + (c.shortage === 0 ? ' done' : ''),
          c.shortage === 0
            ? (c.approved > c.target
                ? `${c.approved - c.target} extra contributors`
                : 'Goal met')
            : `Need ${c.shortage}`
        )
      );

      box.append(
        top,
        el(
          'div',
          'metric',
          `${c.approved} / ${c.target} contributors confirmed`
        )
      );

      const track = el('div', 'track');
      const fill = el(
        'div',
        'fill' + (c.shortage === 0 ? ' done' : '')
      );

      fill.style.width =
        Math.min(100, 100 * c.approved / c.target) + '%';

      track.append(fill);

      box.append(
        track,
        el('div', 'hint', `${c.pending} contributor(s) pending`)
      );

      needs.append(box);
    }

    const list = $('contributions');
    list.replaceChildren();

    if (!d.contributions.length) {
      list.append(
        el(
          'p',
          'hint',
          'No approved contributions yet. Be the first to sign up!'
        )
      );
    }

    for (const x of d.contributions) {
      const c = d.categories.find(
        c => c.id === x.category
      );

      const item = el('div', 'item');

      item.append(
        el('strong', '', x.dish),
        el(
          'small',
          '',
          `${x.name} • ${c?.name || x.category} • ` +
          `${x.servings} servings`
        )
      );

      list.append(item);
    }

    const sel = $('category');
    const old = sel.value;

    sel.replaceChildren(
      new Option('Choose category', '')
    );

    for (const c of [...latest].sort(
      (a, b) => b.shortage - a.shortage
    )) {
      const status = isKpl ? '' : c.shortage
        ? ` — NEED ${c.shortage}`
        : c.approved > c.target
          ? ' — Above goal'
          : ' — Goal met';

      sel.add(
        new Option(
          isKpl && KPL_DISH_EXAMPLES[c.id]
            ? `${c.name.toUpperCase()} — ${KPL_DISH_EXAMPLES[c.id]}`
            : `${c.name}${status}`,
          c.id
        )
      );
    }

    sel.value = old;
    tip();

  } catch (e) {
    if (isKpl) { $('kplAttendanceCount').textContent='—'; $('kplUniqueCount').textContent='—'; $('kplUniqueMessage').textContent='Contributor count temporarily unavailable. Please refresh.'; }
    $('needs').textContent =
      'Unable to load food needs. Please refresh.';

    $('contributions').textContent =
      'Unable to load contributions.';
  }
}

function renderKplCategoryPicker() {
  const sel = $('category');
  let picker = $('kplCategoryPicker');
  if (!picker) {
    picker = el('details');
    picker.id = 'kplCategoryPicker';
    picker.style.cssText = 'border:1px solid #c5a253;border-radius:10px;padding:12px;margin-bottom:8px;';
    sel.before(picker);
    // Keep native control available for required-field validation and keyboard use.
    sel.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;';
    sel.addEventListener('focus', () => picker.querySelector('summary')?.focus());
    sel.addEventListener('invalid', () => { picker.open = true; picker.querySelector('summary')?.focus(); });
    document.addEventListener('click', e => { if (!picker.contains(e.target)) picker.open = false; });
    picker.addEventListener('keydown', e => { if (e.key === 'Escape') { picker.open = false; picker.querySelector('summary')?.focus(); } });
  }
  const summary = el('summary');
  summary.style.cssText = 'cursor:pointer;overflow-wrap:anywhere;';
  const chosen = latest.find(c => c.id === sel.value);
  summary.append(el('strong', '', chosen ? chosen.name.toUpperCase() : 'Choose category'));
  if (chosen) summary.append(document.createTextNode(' — ' + (KPL_DISH_EXAMPLES[chosen.id] || '')));
  picker.replaceChildren(summary);
  for (const opt of sel.options) {
    const c = latest.find(x => x.id === opt.value);
    const button = el('button');
    button.type = 'button';
    button.style.cssText = 'display:block;width:100%;text-align:left;white-space:normal;background:#fff;color:#111;border:0;border-top:1px solid #ddd;border-radius:0;padding:10px 4px;font:inherit;cursor:pointer;';
    button.append(el('strong', '', c ? c.name.toUpperCase() : 'Choose category'));
    if (c) button.append(document.createTextNode(' — ' + (KPL_DISH_EXAMPLES[c.id] || '')));
    button.setAttribute('aria-pressed', String(opt.value === sel.value));
    button.addEventListener('click', () => {
      sel.value = opt.value;
      sel.dispatchEvent(new Event('change', {bubbles:true}));
      picker.open = false;
      picker.querySelector('summary').focus();
    });
    picker.append(button);
  }
}

function tip() {
  const c = latest.find(
    x => x.id === $('category').value
  );

  if (isKpl) { renderKplCategoryPicker(); $('categoryTip').textContent = c ? `Examples: ${KPL_DISH_EXAMPLES[c.id] || 'Other dishes welcome'}. Other dishes are welcome!` : ''; return; }
  $('categoryTip').textContent = !c
    ? ''
    : c.shortage
      ? `We are looking for ${c.shortage} more contributor(s). ` +
        `Plan your contribution for about ${event.attendees} people.`
      : c.approved > c.target
        ? `${c.approved - c.target} contributor(s) above ` +
          'the minimum. More contributions are welcome!'
        : 'Contributor goal met. More contributions are welcome!';
}

function setupRsvpChoice(){
  const f=$('signup');
  f.parentElement.querySelector('h2').textContent='Join Us for the Holiday Dinner!';
  f.querySelector('p.hint').textContent='Everyone is welcome! Please RSVP even if you are not bringing a dish. Use the same email for additional dishes.';
  const category=$('category');
  const label=f.querySelector('label[for=category]');
  const end=$('servings').nextElementSibling;
  const fields=el('div');
  label.before(fields);
  let node=fields.nextElementSibling;
  while(node){const next=node.nextElementSibling;fields.append(node);if(node===end)break;node=next;}
  const prompt=el('label','','Will you be bringing a dish? *');prompt.htmlFor='kplRsvpChoice';
  const choice=el('select');choice.id='kplRsvpChoice';choice.required=true;
  choice.add(new Option('Choose an option',''));choice.add(new Option("I'm bringing a dish",'food'));choice.add(new Option('Not bringing an item','none'));
  fields.before(prompt,choice);
  const update=()=>{const show=choice.value==='food';fields.hidden=!show;for(const x of [category,$('dish'),$('servings')]){x.disabled=!show;x.required=show;}};
  choice.addEventListener('change',update);update();
  f.querySelector('button[type=submit]').textContent='Submit My RSVP';
}
if (applyEvent()) {
  if(isKpl)setupRsvpChoice();
  $('category').addEventListener('change', tip);

  $('signup').addEventListener('submit', async e => {
    e.preventDefault();

    const f = e.currentTarget;
    const button = f.querySelector('button[type=submit]');
    const message = $('formMessage');

    button.disabled = true;
    message.textContent = 'Submitting…';
    message.className = '';

    try {
      const payload =
        Object.fromEntries(new FormData(f).entries());

      const email =
        String(payload.email || '').trim().toLowerCase();

      if (
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ) {
        throw Error('Enter a valid email address');
      }

      let digits =
        String(payload.phone || '').replace(/\D/g, '');

      if (
        digits.length === 11 &&
        digits.startsWith('1')
      ) {
        digits = digits.slice(1);
      }

      if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(digits)) {
        throw Error('Enter a valid 10-digit U.S. mobile number');
      }

      if(isKpl && $('kplRsvpChoice').value==='none'){payload.category='attendance-only';payload.dish='Not bringing an item';payload.servings=0;}
      payload.email = email;
      payload.phone =
        `${digits.slice(0, 3)}-` +
        `${digits.slice(3, 6)}-` +
        `${digits.slice(6)}`;

      const r = await fetch(
        `/api/potluck/signup?eventId=${encodeURIComponent(eventId)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        }
      );

      const d = await r.json();

      if (!r.ok) {
        throw Error(d.error || 'Submission failed');
      }

      message.className = 'ok';
      message.textContent =
        isKpl?'Thank you! Your RSVP has been received for organizer verification.':'Contribution received! Pending organizer verification.';

      $('category').value = '';
      $('dish').value = '';
      $('notes').value = '';
      $('servings').value = isKpl ? '' : String(event.attendees);

      await load();

    } catch (err) {
      message.className = 'error';
      message.textContent = err.message;

    } finally {
      button.disabled = false;
    }
  });

  load();
}
