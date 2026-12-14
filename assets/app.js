// Rewear prototype interactions: segmented controls, chips and the Sell / Swap / Both toggle.
document.querySelectorAll('button[data-label]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var group = btn.className;
    var siblings = document.querySelectorAll('button[class="' + group + '"]');
    var isSeg = group.indexOf('seg') === 0;
    siblings.forEach(function (b) {
      var on = b === btn;
      if (isSeg) {
        b.style.background = on ? '#FFFFFF' : 'transparent';
        b.style.color = on ? '#16201A' : '#5B6B60';
      } else {
        b.style.border = on ? '1.5px solid #2E6B4A' : '1px solid #D5D9CF';
        b.style.background = on ? '#EEF3E8' : '#FFFFFF';
        b.style.color = on ? '#2E6B4A' : '#16201A';
      }
    });
    if (group === 'seg modes') {
      var mode = btn.dataset.label;
      var price = document.getElementById('price');
      var note = document.getElementById('swapnote');
      if (price) price.hidden = mode === 'Swap';
      if (note) note.hidden = mode === 'Sell';
    }
  });
});
