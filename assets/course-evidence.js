(() => {
  'use strict';
  document.querySelectorAll('[data-lab-comparison]').forEach(root => {
    const groups = [...root.querySelectorAll('.lab-image-pair')];
    const select = root.querySelector('[data-pair-select]');
    const modes = [...root.querySelectorAll('[data-pair-mode]')];
    let mode = 'both';
    function update() {
      groups.forEach((group,i) => {
        group.hidden = i !== Number(select.value);
        group.dataset.mode = mode;
        group.querySelector('[data-pair-original]').hidden = mode === 'result';
        group.querySelector('[data-pair-result]').hidden = mode === 'original';
      });
      modes.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.pairMode === mode)));
    }
    select.addEventListener('change', update);
    modes.forEach(button => button.addEventListener('click', () => {mode = button.dataset.pairMode;update();}));
    update();
  });
  const pictures = [...document.querySelectorAll('main figure img')];
  if (!pictures.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'lab-image-dialog';
  dialog.setAttribute('aria-label', '查看实验图片大图');
  const header = document.createElement('header');
  const title = document.createElement('p');
  const close = document.createElement('button');
  close.type = 'button';close.textContent = '关闭大图';
  const picture = document.createElement('img');
  header.append(title,close);dialog.append(header,picture);document.body.appendChild(dialog);
  close.addEventListener('click', () => dialog.close());
  pictures.forEach(image => {
    const button = document.createElement('button');
    button.type = 'button';button.className = 'lab-zoom-button';button.textContent = '查看大图 ↗';
    button.setAttribute('aria-label', '放大：' + (image.alt || '实验图片'));
    image.parentElement.appendChild(button);
    button.addEventListener('click', () => {
      picture.src = image.currentSrc || image.src;picture.alt = image.alt;
      title.textContent = image.alt || '实验图片';
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else window.open(picture.src,'_blank','noopener');
    });
  });
})();
