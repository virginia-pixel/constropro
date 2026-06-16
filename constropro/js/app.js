document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    const page = item.dataset.page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    item.classList.add('active');
    document.getElementById('page-' + page).classList.add('active');
  });
});

document.querySelectorAll('.metric-card.card-3d').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateZ(8px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

const modalForms = {
  project: {
    title: 'Add New Project',
    fields: [
      { label: 'Project name', name: 'name', type: 'text', placeholder: 'e.g. Nairobi Road Phase 2', full: true },
      { label: 'Client', name: 'client', type: 'text', placeholder: 'Client name' },
      { label: 'Budget (KSh)', name: 'budget', type: 'text', placeholder: 'e.g. 2,400,000' },
      { label: 'Start date', name: 'start', type: 'date' },
      { label: 'End date', name: 'end', type: 'date' },
      { label: 'Status', name: 'status', type: 'select', options: ['On track', 'Delayed', 'Finishing', 'Completed'] }
    ]
  },
  equipment: {
    title: 'Add Equipment Item',
    fields: [
      { label: 'Item name', name: 'name', type: 'text', placeholder: 'e.g. Excavator', full: true },
      { label: 'Category', name: 'category', type: 'select', options: ['Mixing', 'Compaction', 'Power', 'Access', 'Lifting', 'Other'] },
      { label: 'Quantity', name: 'qty', type: 'number', placeholder: '1' },
      { label: 'Assigned project', name: 'project', type: 'text', placeholder: 'Project name or leave blank' },
      { label: 'Status', name: 'status', type: 'select', options: ['Available', 'In use', 'Maintenance'] }
    ]
  },
  employee: {
    title: 'Add Employee',
    fields: [
      { label: 'Full name', name: 'name', type: 'text', placeholder: 'Full name', full: true },
      { label: 'Role', name: 'role', type: 'text', placeholder: 'e.g. Site supervisor' },
      { label: 'Phone number', name: 'phone', type: 'tel', placeholder: '07XX XXX XXX' },
      { label: 'Monthly pay (KSh)', name: 'pay', type: 'text', placeholder: 'e.g. 45,000' },
      { label: 'Assigned project', name: 'project', type: 'text', placeholder: 'Project name or leave blank' },
      { label: 'Status', name: 'status', type: 'select', options: ['Active', 'On leave', 'Terminated'] }
    ]
  },
  invoice: {
    title: 'New Invoice',
    fields: [
      { label: 'Client', name: 'client', type: 'text', placeholder: 'Client name', full: true },
      { label: 'Project', name: 'project', type: 'text', placeholder: 'Project name' },
      { label: 'Amount (KSh)', name: 'amount', type: 'text', placeholder: 'e.g. 120,000' },
      { label: 'Invoice date', name: 'date', type: 'date' },
      { label: 'Due date', name: 'due', type: 'date' },
      { label: 'Status', name: 'status', type: 'select', options: ['Pending', 'Paid', 'Overdue'] }
    ]
  }
};

function openModal(type) {
  const config = modalForms[type];
  if (!config) return;
  document.getElementById('modal-title').textContent = config.title;
  let html = '', i = 0;
  while (i < config.fields.length) {
    const f = config.fields[i];
    if (f.full) {
      html += `<div class="form-row" style="grid-template-columns:1fr"><div class="form-group">${fieldHTML(f)}</div></div>`;
      i++;
    } else if (config.fields[i+1] && !config.fields[i+1].full) {
      html += `<div class="form-row"><div class="form-group">${fieldHTML(f)}</div><div class="form-group">${fieldHTML(config.fields[i+1])}</div></div>`;
      i += 2;
    } else {
      html += `<div class="form-row" style="grid-template-columns:1fr"><div class="form-group">${fieldHTML(f)}</div></div>`;
      i++;
    }
  }
  document.getElementById('modal-body').innerHTML = html;
  document.getElementById('modal-overlay').classList.add('open');
}

function fieldHTML(f) {
  const lbl = `<label>${f.label}</label>`;
  if (f.type === 'select') {
    const opts = f.options.map(o => `<option>${o}</option>`).join('');
    return `${lbl}<select name="${f.name}">${opts}</select>`;
  }
  return `${lbl}<input type="${f.type}" name="${f.name}" placeholder="${f.placeholder || ''}">`;
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

document.addEventListener('mousemove', e => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  document.querySelector('.scene-bg').style.background = `
    radial-gradient(ellipse 80% 60% at ${40 + x*20}% ${-10 + y*30}%, rgba(139,26,47,0.28) 0%, transparent 70%),
    radial-gradient(ellipse 50% 40% at ${70 + x*15}% ${60 + y*20}%, rgba(201,150,90,0.13) 0%, transparent 60%),
    #0d0608
  `;
});
