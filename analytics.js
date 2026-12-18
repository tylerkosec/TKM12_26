/* Analytics for tylerkosec.com: Google Analytics 4 and the Meta pixel.
   Both stay OFF until an ID is filled in below. Nothing loads and nothing is
   tracked while they are empty.

   GA4 ID:   Google Analytics > Admin > Data streams > your site > Measurement ID (starts with G-)
   Pixel ID: Meta Events Manager > Data sources > your pixel > Pixel ID (a long number)

   Conversions this sends:
     quiz_finished    the fit check is done (fit: yes or no)        Meta: QuizFinished (custom)
     quiz_book_click  someone who fits heads to the calendar        Meta: Lead
     call_booked      the booking page sent them back to /thanks    Meta: Schedule
     guide_signup     the free guide, with an email                 Meta: CompleteRegistration
   In GA4, mark quiz_finished and call_booked as key events.

   Visitors whose browser sends Global Privacy Control do not get the Meta pixel. */
(function () {
  var GA4 = '';     // e.g. 'G-AB12CD34EF'
  var PIXEL = '';   // e.g. '123456789012345'

  var queued = [];
  window.tkmTrack = function (name, params) { queued.push([name, params]); };
  if (!GA4 && !PIXEL) { window.tkmTrack = function () {}; return; }

  if (GA4) {
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4;
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA4);
  }

  var pixelOn = PIXEL && !navigator.globalPrivacyControl;
  if (pixelOn) {
    /* Meta's standard loader */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL);
    window.fbq('track', 'PageView');
  }

  var META = {
    quiz_finished: ['trackCustom', 'QuizFinished'],
    quiz_book_click: ['track', 'Lead'],
    call_booked: ['track', 'Schedule'],
    guide_signup: ['track', 'CompleteRegistration']
  };
  window.tkmTrack = function (name, params) {
    params = params || {};
    try { if (GA4 && window.gtag) window.gtag('event', name, params); } catch (e) {}
    try { if (pixelOn && window.fbq) { var m = META[name] || ['trackCustom', name]; window.fbq(m[0], m[1], params); } } catch (e) {}
  };
  queued.forEach(function (q) { window.tkmTrack(q[0], q[1]); });

  /* A page can ask for an event on load: <body data-track="call_booked"> */
  var onLoad = document.body && document.body.getAttribute('data-track');
  if (onLoad) window.tkmTrack(onLoad, {});
})();
