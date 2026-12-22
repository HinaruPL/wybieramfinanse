(function () {
  var KEY = 'wybieramfinanse_koperty_v1';
  // Przykładowy podział w procentach, tylko punkt wyjścia do własnych zmian.
  var START = { dom: 30, jedzenie: 20, transport: 8, dzieci: 12, przyjemnosci: 15, oszczednosci: 15 };
  var income = document.getElementById('wyplata');
  if (!income) { return; }
  var envelopes = Array.prototype.slice.call(document.querySelectorAll('.envelope'));
  var leftBox = document.getElementById('zostalo');
  var money = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0, useGrouping: 'always' });

  function value(input) { return Math.max(0, Math.round(Number(input.value) || 0)); }
  function field(envelope) { return envelope.querySelector('input'); }

  function save() {
    var data = { wyplata: value(income) };
    envelopes.forEach(function (e) { data[e.dataset.id] = value(field(e)); });
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (error) {}
  }

  function render() {
    var total = value(income);
    var sum = 0;
    envelopes.forEach(function (e) {
      var amount = value(field(e));
      var share = total > 0 ? amount / total : 0;
      sum += amount;
      e.style.setProperty('--fill', Math.min(1, share / 0.4).toFixed(3));
      e.querySelector('.share').textContent = Math.round(share * 100) + '% wypłaty';
    });
    var left = total - sum;
    leftBox.classList.toggle('over', left < 0);
    leftBox.firstChild.textContent = left < 0 ? 'Koperty są za pełne o' : 'Zostało do rozdzielenia';
    leftBox.querySelector('strong').textContent = money.format(Math.abs(left)) + ' zł';
  }

  function split() {
    var total = value(income);
    var used = 0;
    envelopes.forEach(function (e) {
      if (e.dataset.id === 'oszczednosci') { return; }
      var amount = Math.floor(total * START[e.dataset.id] / 1000) * 10;
      field(e).value = amount;
      used += amount;
    });
    envelopes.forEach(function (e) { if (e.dataset.id === 'oszczednosci') { field(e).value = total - used; } });
    render();
  }

  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (error) {}
  if (saved) {
    income.value = saved.wyplata;
    envelopes.forEach(function (e) { field(e).value = saved[e.dataset.id] || 0; });
    render();
  } else {
    split();
  }
  document.getElementById('koperty').addEventListener('input', function () { render(); save(); });
  document.getElementById('rozdziel').addEventListener('click', function () { split(); save(); });
  document.getElementById('drukuj').addEventListener('click', function () { window.print(); });
})();
