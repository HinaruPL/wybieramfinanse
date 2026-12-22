(function () {
  var money = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0, useGrouping: 'always' });
  function num(id) { return Math.max(0, Number(document.getElementById(id).value) || 0); }
  function months(n) {
    var tens = n % 100, ones = n % 10;
    if (n === 1) { return '1 miesiąc'; }
    return n + (ones >= 2 && ones <= 4 && (tens < 12 || tens > 14) ? ' miesiące' : ' miesięcy');
  }
  function show(id, big, text) {
    var out = document.getElementById(id);
    out.textContent = '';
    var strong = document.createElement('strong');
    strong.textContent = big;
    out.appendChild(strong);
    out.appendChild(document.createTextNode(text));
  }
  function bind(form, run) {
    var el = document.getElementById(form);
    if (el) { el.addEventListener('input', run); el.addEventListener('submit', function (e) { e.preventDefault(); }); run(); }
  }
  bind('cel', function () {
    var left = Math.max(0, num('cel-kwota') - num('cel-mam'));
    var time = Math.floor(num('cel-miesiace'));
    if (left === 0) { return show('cel-wynik', 'Masz już całą kwotę', 'Możesz odhaczyć ten cel.'); }
    if (!time) { return show('cel-wynik', 'Wpisz liczbę miesięcy', 'Wtedy policzę, ile odkładać.'); }
    show('cel-wynik', money.format(Math.ceil(left / time)) + ' zł miesięcznie', 'Brakuje ' + money.format(left) + ' zł. To około ' + money.format(Math.ceil(left / time / 4.33)) + ' zł tygodniowo przez ' + months(time) + '. Wynik nie uwzględnia odsetek.');
  });
  bind('poduszka', function () {
    var goal = num('pod-wydatki') * num('pod-ile');
    var left = Math.max(0, goal - num('pod-mam'));
    var pace = num('pod-tempo');
    if (left === 0) { return show('pod-wynik', money.format(goal) + ' zł', 'Twoja poduszka jest już gotowa.'); }
    show('pod-wynik', money.format(goal) + ' zł', 'Brakuje ' + money.format(left) + ' zł. ' + (pace > 0 ? 'Odkładając ' + money.format(pace) + ' zł miesięcznie, uzbierasz to przez ' + months(Math.ceil(left / pace)) + '.' : 'Wpisz, ile odkładasz co miesiąc, a policzę, ile to potrwa.'));
  });
})();
