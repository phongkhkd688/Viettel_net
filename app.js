'use strict';

const groups = ['Combo', 'Internet & Mesh', 'Internet & TV360', 'Internet & Camera', 'Nhà nhiều tầng', 'Tốc độ 1 Gbps'];
const wifi = 'Modem Wi‑Fi 6';
const xgs = wifi + ' XGS-PON';
const mesh = count => count + ' bộ Mesh Wi‑Fi';
const plans = [
  [0, 'NETVT01', 300, 225000, wifi, 'Camera', 'TV360'],
  [0, 'MESHVT01', 300, 240000, wifi, mesh(1), 'Camera', 'TV360'],
  [1, 'NETVT1', 300, 195000, wifi],
  [1, 'NETVT2', 500, 240000, wifi],
  [1, 'MESHVT1', 300, 210000, wifi, mesh(1)],
  [2, 'NETVT1_GIAITRI', 300, 215000, wifi, 'TV360'],
  [2, 'NETVT2_GIAITRI', 500, 260000, wifi, 'TV360'],
  [2, 'MESHVT1_GIAITRI', 300, 230000, wifi, mesh(1), 'TV360'],
  [3, 'NETVT1_CAM1', 350, 215000, wifi, 'Camera AI'],
  [3, 'NETVT2_CAM1', 500, 260000, wifi, 'Camera AI'],
  [3, 'MESHVT1_CAM1', 350, 230000, wifi, mesh(1), 'Camera AI'],
  [3, 'MESHVT2_CAM1', 500, 265000, wifi, mesh(2), 'Camera AI'],
  [4, 'MESHVT2', 500, 245000, wifi, mesh(2)],
  [4, 'MESHVT3', 500, 299000, wifi, mesh(3), 'TV360'],
  [5, 'GIGA1', 1000, 320000, xgs],
  [5, 'GIGA2', 1000, 355000, xgs, mesh(1)],
  [5, 'GIGA3', 1000, 390000, xgs, mesh(2)],
  [5, 'GIGA4', 1000, 425000, xgs, mesh(3)]
];

const region = document.querySelector('#region');
const filters = document.querySelector('#filters');
const cards = document.querySelector('#packages');
const dialog = document.querySelector('#consult');
const message = document.querySelector('#message');
const status = document.querySelector('#copy-status');
const currency = new Intl.NumberFormat('vi-VN');
let group = -1;

function renderPlans() {
  const visible = plans.filter(([category]) =>
    (group === -1 || group === category) && (region.value !== 'other' || category !== 5)
  );
  const count = document.querySelector('#count');
  count.textContent = visible.length ? visible.length + ' gói cước' : 'Chưa có gói trong nhóm này cho khu vực đã chọn.';
  cards.innerHTML = visible.map(([category, name, speed, price, ...features]) => `
    <article class="card">
      <p class="group">${groups[category]}${category === 5 ? ' · Hà Nội và TP. Hồ Chí Minh' : ''}</p>
      <h3>${name}</h3>
      <p class="speed">${speed === 1000 ? '1 Gbps' : speed + ' Mbps'}</p>
      <p class="features">${features.join(' + ')}</p>
      <p class="price"><strong>${currency.format(price)}đ</strong> / tháng</p>
      <button type="button" class="button outline" data-plan="${name}" aria-label="Tư vấn gói ${name}">Tư vấn gói này</button>
    </article>`).join('');
}

['Tất cả', ...groups].forEach((label, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'filter';
  button.textContent = label;
  button.setAttribute('aria-pressed', String(index === 0));
  button.addEventListener('click', () => {
    filters.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    group = index - 1;
    renderPlans();
  });
  filters.append(button);
});

region.addEventListener('change', renderPlans);
cards.addEventListener('click', event => {
  const button = event.target.closest('[data-plan]');
  if (!button) return;
  const area = region.value === 'all' ? '' : ' Khu vực lắp đặt: ' + region.selectedOptions[0].text + '.';
  document.querySelector('#consult-title').textContent = 'Tư vấn gói ' + button.dataset.plan;
  message.value = 'Chào anh/chị, tôi muốn được tư vấn lắp đặt Internet Viettel gói ' + button.dataset.plan + '.' + area;
  status.textContent = '';
  dialog.showModal();
});

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = 'Đã sao chép. Mở Zalo để dán và gửi tin nhắn.';
  } catch {
    message.focus();
    message.select();
    status.textContent = 'Hãy sao chép phần tin nhắn đã được chọn.';
  }
});

renderPlans();
