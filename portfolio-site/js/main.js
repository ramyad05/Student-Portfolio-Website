// ---- Vanilla JavaScript ----
document.querySelectorAll('.year').forEach(function (el) { el.textContent = new Date().getFullYear(); });

// Profile photo: click to preview a photo from your computer (stays in the browser, not uploaded)
var photo = document.getElementById('photo');
if (photo) {
  var input = document.getElementById('photoInput');
  photo.addEventListener('click', function () { input.click(); });
  input.addEventListener('change', function () {
    var f = input.files[0]; if (!f) return;
    var reader = new FileReader();
    reader.onload = function (e) {
      var img = photo.querySelector('img') || document.createElement('img');
      img.src = e.target.result; img.alt = 'Ramya profile photo'; photo.appendChild(img);
    };
    reader.readAsDataURL(f);
  });
}

// ---- jQuery ----
$(function () {
  // Mobile menu
  $('.burger').on('click', function () {
    var open = $('.links').toggleClass('show').hasClass('show');
    $(this).attr('aria-expanded', open);
  });

  // Typing effect for roles (Home)
  var roles = ['Computer Science and Engineering Student'];
  var $r = $('#typed'), ri = 0, ci = 0, del = false;
  (function type() {
    if (!$r.length) return;
    var word = roles[ri];
    $r.text(word.substring(0, ci));
    if (!del && ci++ === word.length) { del = true; return setTimeout(type, 1400); }
    if (del && --ci === 0) { del = false; ri = (ri + 1) % roles.length; }
    setTimeout(type, del ? 35 : 70);
  })();

  // Project accordion (Resume)
  $('.proj .head').on('click', function () {
    var $p = $(this).closest('.proj');
    $p.toggleClass('open').find('.body').slideToggle(250);
    $(this).attr('aria-expanded', $p.hasClass('open'));
  });
  $('.proj:first .head').trigger('click');

  // Skill category filter (Resume)
  $('.tabs button').on('click', function () {
    var f = $(this).data('f');
    $('.tabs button').removeClass('on'); $(this).addClass('on');
    $('.skillbox').each(function () {
      $(this).toggleClass('hide', f !== 'all' && $(this).data('c') !== f);
    });
  });

  // Editable bio-data placeholders, saved in this browser (Bio-data)
  $('.ph').each(function () {
    var $e = $(this), k = 'bio_' + $e.data('key'), saved = localStorage.getItem(k);
    if (saved) $e.text(saved).addClass('filled');
  }).on('focus', function () {
    if (!$(this).hasClass('filled')) $(this).text('');
  }).on('blur', function () {
    var $e = $(this), t = $.trim($e.text());
    if (t) { $e.addClass('filled'); localStorage.setItem('bio_' + $e.data('key'), t); }
    else { $e.removeClass('filled').text($e.data('hint')); localStorage.removeItem('bio_' + $e.data('key')); }
  });
  $('#clear').on('click', function () {
    $('.ph').each(function () { $(this).removeClass('filled').text($(this).data('hint')); });
    Object.keys(localStorage).filter(function (k) { return k.indexOf('bio_') === 0; })
      .forEach(function (k) { localStorage.removeItem(k); });
  });
  $('#print').on('click', function () { window.print(); });

  // Back to top
  $(window).on('scroll', function () { $('#top').toggle($(this).scrollTop() > 400); });
  $('#top').on('click', function () { $('html,body').animate({ scrollTop: 0 }, 400); });
});
