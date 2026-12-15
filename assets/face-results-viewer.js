(() => {
  'use strict';
  const root = document.getElementById('face-project');
  if (!root || !window.CV_FACE_RESULTS) return;
  const records = window.CV_FACE_RESULTS.samples.filter(s => s.split === 'test');
  const find = id => document.getElementById(id);
  const filter = find('face-filter');
  const select = find('face-sample');
  let visible = [];
  const modes = {all: () => true, known: s => s.known, unknown: s => !s.known, failed: s => !s.correct};
  function render() {
    const index = Number(select.value);
    const sample = visible[index];
    if (!sample) return;
    find('face-result-image').src = '../../assets/face-results/' + sample.preview;
    find('face-original-image').src = '../../assets/face-results/' + sample.preview.replace('test-', 'original-').replace('.jpg', '.png');
    find('face-original-image').alt = '原始合成人脸输入：' + sample.identity;
    find('face-result-image').alt = sample.identity + '：' + (sample.correct ? '识别正确' : '识别失败') + '，实际 RetinaFace 检测框';
    find('face-result-kind').textContent = sample.known ? '已登记身份 / HELD-OUT TEST' : '未知身份 / HELD-OUT TEST';
    find('face-result-title').textContent = sample.identity;
    find('face-result-truth').textContent = sample.known ? sample.identity : 'unknown（未登记）';
    find('face-result-prediction').textContent = sample.prediction;
    find('face-result-nearest').textContent = sample.nearest || '—';
    find('face-result-score').textContent = sample.usable ? sample.score.toFixed(6) : '处理失败';
    const status = find('face-result-status');
    status.textContent = sample.correct ? '正确' : sample.prediction === 'unknown' && sample.known ? '失败 · 已登记身份被误拒' : '失败';
    status.setAttribute('data-failed', String(!sample.correct));
    find('face-result-explanation').textContent = !sample.usable ? '本张图片处理失败，未计为正确拒识。' : sample.prediction === 'unknown' ? '最高相似度低于校准阈值，系统返回未知。' : '最高相似度达到校准阈值，系统返回最近登记身份。';
    find('face-result-position').textContent = (index + 1) + ' / ' + visible.length;
  }
  function update() {
    const previous = visible[Number(select.value)]?.path;
    visible = records.filter(modes[filter.value] || modes.all);
    select.replaceChildren();
    visible.forEach((s,i) => {
      const option = document.createElement('option');
      option.value = String(i);
      option.textContent = s.path.replace('test/', '');
      select.appendChild(option);
    });
    const restore = visible.findIndex(s => s.path === previous);
    select.value = String(restore < 0 ? 0 : restore);
    render();
  }
  filter.addEventListener('change', update);
  select.addEventListener('change', render);
  find('face-result-prev').addEventListener('click', () => {select.value = String((Number(select.value) + visible.length - 1) % visible.length);render();});
  find('face-result-next').addEventListener('click', () => {select.value = String((Number(select.value) + 1) % visible.length);render();});
  find('face-show-failures').addEventListener('click', () => {filter.value = 'failed';update();});
  update();
})();
