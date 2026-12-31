(function($) {
  "use strict";

  var RAIL_MIN = 992; // the left toolbar shows from here; below it, the phone menu

  // Phone menu (below 992px): the menu button turns the toolbar <nav> into a
  // full-screen menu (html.menu-open). Closed by the button, Escape, a link
  // click, or widening the window to the toolbar layout.
  var $menuToggle = $('.menu-toggle');
  var menuIsOpen = function() {
    return document.documentElement.classList.contains('menu-open');
  };
  var openMenu = function() {
    document.documentElement.classList.add('menu-open');
    $menuToggle.attr({ 'aria-expanded': 'true', 'aria-label': 'Close menu' })
      .find('i').removeClass('fa-bars').addClass('fa-times');
    // Focus the menu panel itself (not its first link, which would then look
    // highlighted), so Tab continues into the menu
    $('#sideNav').attr('tabindex', '-1').trigger('focus');
  };
  var closeMenu = function(restoreFocus) {
    if (!menuIsOpen()) {
      return;
    }
    document.documentElement.classList.remove('menu-open');
    $menuToggle.attr({ 'aria-expanded': 'false', 'aria-label': 'Open menu' })
      .find('i').removeClass('fa-times').addClass('fa-bars');
    if (restoreFocus) {
      $menuToggle.trigger('focus');
    }
  };
  $menuToggle.click(function() {
    if (menuIsOpen()) {
      closeMenu(true);
    } else {
      openMenu();
    }
  });
  $('#sideNav .side-link').click(function() {
    closeMenu(false);
  });
  $(window).on('resize', function() {
    if (window.innerWidth >= RAIL_MIN) {
      closeMenu(false);
    }
  });

  // Highlight the current page's toolbar link
  var page = window.location.pathname.split('/').pop() || 'index.html';
  $('.side-nav-list > li > .side-link').each(function() {
    if ($(this).attr('href') === page) {
      $(this).addClass('active').attr('aria-current', 'page');
    }
  });

  // Section links. From 992px up each page's list opens in a flyout on hover /
  // keyboard focus (CSS only); in the phone menu the caret button beside each
  // page link expands its list.
  $('.submenu-toggle').click(function() {
    var $item = $(this).closest('.has-submenu');
    var open = !$item.hasClass('expanded');
    $item.toggleClass('expanded', open);
    $(this).attr('aria-expanded', open ? 'true' : 'false');
  });

  // Section links that name a portfolio pop-up (research.html#portfolioModal4)
  // open that pop-up: on arrival from another page, and directly when already
  // on the page.
  var showModalFor = function(hash) {
    if (!/^#portfolioModal\d+$/.test(hash || '')) {
      return false;
    }
    var $modal = $(hash);
    if (!$modal.length || !$modal.hasClass('portfolio-modal')) {
      return false;
    }
    $modal.modal('show');
    return true;
  };
  $('.submenu a').click(function(e) {
    var parts = ($(this).attr('href') || '').split('#');
    if (parts.length === 2 && parts[0] === page && showModalFor('#' + parts[1])) {
      e.preventDefault();
    }
    // Drop focus so the hover/focus flyout closes once the pointer leaves
    this.blur();
    closeMenu(false);
  });
  showModalFor(window.location.hash);
  $(window).on('hashchange', function() {
    showModalFor(window.location.hash);
  });
  // Clear the pop-up's hash on close, so reloading doesn't reopen it and the
  // same section link works again
  $('.portfolio-modal').on('hidden.bs.modal', function() {
    if (window.location.hash === '#' + this.id && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  });

  // Contact form (contact.html): opens the visitor's own email app with the
  // message filled in. The purpose is the subject; the visitor's name and email
  // follow the message. The browser checks the required fields first. The form
  // keeps its text, so nothing is lost if no email app opens.
  $('.contact-form').on('submit', function(e) {
    e.preventDefault();
    var $form = $(this);
    var mailto = $form.attr('action');
    var address = mailto.replace('mailto:', '');
    var value = function(name) {
      return $.trim($form.find('[name="' + name + '"]').val());
    };
    var body = value('message') + '\n\n' + value('name') + '\n' + value('email');
    window.location.href = mailto +
      '?subject=' + encodeURIComponent(value('purpose')) +
      '&body=' + encodeURIComponent(body.replace(/\r?\n/g, '\r\n'));
    $form.find('.contact-note').text('Your email app should now be open. If it isn\u2019t, write to me at ')
      .append($('<a></a>').attr('href', mailto).text(address), '.');
  });

  // iPhone Safari applies :active to links only when the page listens for
  // touches; the icons and pills show their brand colour while pressed
  document.addEventListener('touchstart', function() {}, { passive: true });

  // Dark/light theme toggle: the <head> boot script in each page applies the
  // stored (or system-preferred) theme before first paint; this handles the
  // toolbar button and persists the visitor's choice.
  var setThemeIcon = function() {
    var dark = document.documentElement.classList.contains('dark-mode');
    $('#theme-toggle i').toggleClass('fa-moon', !dark).toggleClass('fa-sun', dark);
  };
  setThemeIcon();
  $('#theme-toggle').click(function(e) {
    e.preventDefault();
    var dark = document.documentElement.classList.toggle('dark-mode');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch (err) {}
    setThemeIcon();
  });

  // Site search — static index of every page's content. When site content
  // changes, update the matching entries here (title/text are what's matched).
  var searchIndex = [
    // Home
    { page: 'Home', url: 'index.html', title: 'Chibueze N. Oguejiofor, Ph.D. — Scientist II, Verisk', text: 'Scientist II Verisk Catastrophe & Risk Solutions United States research scientist high-resolution modeling of hurricane physics fluid dynamics meteorology submesoscale turbulent-scale dynamics tropical cyclone intensity natural catastrophe NatCat risk modeling boundary layer physics of hurricanes satellite intelligence synthetic aperture radar SAR near-real-time wind hazard' },
    { page: 'Home', url: 'index.html', title: 'Academic profiles — Google Scholar, ORCID, ResearchGate, GitHub', text: 'Google Scholar citations ORCID 0000-0002-4950-7545 ResearchGate GitHub chibueze-oguejiofor profile links' },
    { page: 'Home', url: 'index.html', title: 'Curriculum Vitae (CV)', text: 'view complete CV resume pdf' },
    // Bio
    { page: 'Bio', url: 'bio.html', title: 'Doctoral research at the University of Notre Dame', text: 'richter lab tropical cyclone rapid intensification air-sea interaction submesoscale turbulent scales storm intensity geostatistical framework sea surface temperature SST anomalies physics of turbulence coherent turbulent structures boundary layer roll vortices mesovortices boundary layer streaks eddies hurricane eyewalls dynamics influence on storm intensity' },
    { page: 'Bio', url: 'bio.html', title: 'Current research interests: satellite remote sensing of tropical cyclones', text: 'remote sensing technology synthetic aperture radar (SAR) overpasses satellite retrievals near-real-time monitoring wind-driven hazards high-resolution wind retrievals hurricane eyewall evolution wind hazards upon landfall' },
    { page: 'Bio', url: 'bio.html', title: 'Ph.D. in Civil and Environmental Engineering & Earth Sciences (Fluid Dynamics), 2020 - 2024', text: 'University of Notre Dame United States dissertation On the Internal Processes Modulating Tropical Cyclone Intensity Turbulent Stresses & Submesoscale Dynamics timeline academic journey' },
    { page: 'Bio', url: 'bio.html', title: 'Postgraduate (PGd.) in Earth System Physics, 2019 - 2020', text: 'International Center for Theoretical Physics ICTP Italy thesis Local and Non-Local PBL schemes in WRF model Impact on the Intensification of Tropical cyclone Idai timeline academic journey' },
    { page: 'Bio', url: 'bio.html', title: 'Masters (MSc.) in Mathematical Sciences, 2018 - 2019', text: 'African Institute for Mathematical Sciences AIMS Rwanda thesis Simulating the influence of Sea Surface Temperature on Tropical Cyclones over South-West Indian ocean UEMS-WRF regional climate model timeline academic journey' },
    { page: 'Bio', url: 'bio.html', title: 'Bachelors (BSc.) in Geophysics, 2012 - 2017', text: 'University of Lagos Nigeria timeline academic journey' },
    // Research
    { page: 'Research', url: 'research.html', title: 'Eddies In The Hurricane Eyewall', text: 'The Dynamics of Turbulent Structures in the N-W quadrant of the Eyewall arXiv preprint coming soon on-going research' },
    { page: 'Research', url: 'research.html', title: 'Turbulence In Hurricanes', text: 'The Diffusive Role of Turbulence in Hurricane Momentum Dynamics momentum diffusion in intense hurricanes mean wind fields published large-eddy simulation category 5 eddy viscosity mixing length Reynolds stresses' },
    { page: 'Research', url: 'research.html', title: 'Tropical Cyclone Rapid Intensification', text: 'Influence of Sea Surface Temperature SST length scales published multiscale anomalies predictability onset timing Hurricane Irma cold wakes ocean eddies translation speed convective asymmetries' },
    // Publications — peer-reviewed
    { page: 'Publications', url: 'publications.html', title: 'Near-surface Coherent Structures in an Intense Tropical Cyclone: Conditional Eddies and Vertical Momentum Fluxes (2025)', text: 'Oguejiofor Richter Journal of Fluid Mechanics in preparation arXiv preprint peer-reviewed' },
    { page: 'Publications', url: 'publications.html', title: 'The Role of Turbulence in an Intense Tropical Cyclone: Momentum Diffusion, Eddy Viscosities, and Mixing Lengths (2024)', text: 'Oguejiofor Bryan Rotunno Sullivan Richter Journal of the Atmospheric Sciences peer-reviewed' },
    { page: 'Publications', url: 'publications.html', title: 'Onset of Tropical Cyclone Rapid Intensification: Evaluating the response to Length Scales of Sea Surface Temperature Anomalies (2023)', text: 'Oguejiofor Wainwright Rudzin Richter Journal of the Atmospheric Sciences peer-reviewed' },
    // Publications — thesis & dissertation
    { page: 'Publications', url: 'publications.html', title: 'Doctoral Dissertation (2024): On the Internal Processes Modulating Tropical Cyclone Intensity', text: 'Turbulent Stresses & Submesoscale Dynamics thesis dissertation Notre Dame' },
    { page: 'Publications', url: 'publications.html', title: 'Thesis (2020): Local and Non-Local PBL schemes in WRF model', text: 'planetary boundary layer Impact on the Intensification of Tropical cyclone Idai 2019 thesis ICTP' },
    { page: 'Publications', url: 'publications.html', title: 'Thesis (2019): Simulating the influence of SST on tropical cyclones over South-West Indian ocean', text: 'sea surface temperature UEMS-WRF regional climate model thesis AIMS' },
    // Publications — conferences
    { page: 'Publications', url: 'publications.html', title: '36th Conference on Hurricanes and Tropical Meteorology (AMS), 2024 — Long Beach, California', text: 'The diffusive role of turbulence in an intense tropical cyclone conference' },
    { page: 'Publications', url: 'publications.html', title: '23rd Conference on Air-Sea Interaction, 103rd AMS Annual Meeting, 2023 — Denver, Colorado', text: 'Tropical cyclone rapid intensification response to length scales of sea surface temperature anomalies conference' },
    { page: 'Publications', url: 'publications.html', title: '35th Conference on Hurricanes and Tropical Meteorology (AMS), 2022 — New Orleans', text: 'sensitivity of hurricane intensification to length scales of sea surface temperature SST heterogeneities conference' },
    { page: 'Publications', url: 'publications.html', title: 'Ocean Sciences Meeting (OSM), 2022 — virtual', text: 'dependence of hurricane intensity on varying SST patterns idealized model simulations conference' },
    { page: 'Publications', url: 'publications.html', title: 'Front Range Tropical Cyclone Workshop, 2022 — Fort Collins, Colorado', text: 'rapid intensification multiscale anomalies sea surface temperature conference' },
    { page: 'Publications', url: 'publications.html', title: 'American Geophysical Union (AGU) Fall Meeting, 2021 — New Orleans', text: 'dependence of hurricane intensity on varying SST patterns idealized model simulations conference recorded presentation' },
    { page: 'Publications', url: 'publications.html', title: 'Midwest Student Conference on Atmospheric Research (MSCAR), 2021 — virtual', text: 'dependence of hurricane intensity on varying SST patterns idealized model simulations conference slides' },
    // Satellite products
    { page: 'Satellite Products', url: 'satellite-products.html', title: 'Synthetic Aperture Radar (SAR)', text: 'Monitoring the structural evolution of storms with high resolution 500m SAR imagery Sentinel Radarsat RCM satellite missions Hurricane Polo 2026 successive SAR snapshots track Pacific coast Mexico' },
    { page: 'Satellite Products', url: 'satellite-products.html', title: 'Cloud Profiling Radars & Multispectral Imagers', text: 'Cloud Profiling Radar CPR Multi-Spectral Imager MSI Atmospheric Lidar ATLID Broad-Band Radiometer BBR ESA EARTHCare satellite mission Typhoon Fung-Wong 2025 cross section storm structure Phillipines' },
    { page: 'Satellite Products', url: 'satellite-products.html', title: 'Geostationary Satellite', text: 'Advanced Baseline Imager ABI Geostationary Operational Environmental Satellite GOES SAR data sources Hurricane Melissa 2025 landfall Jamaica' },
    // Press (newest first)
    { page: 'Press', url: 'press.html', title: 'Ph.D. student joins NCAR Graduate Visitor Program to examine the dynamics of hurricanes (2022)', text: 'press news media College of Engineering University of Notre Dame NCAR National Center for Atmospheric Research Graduate Visitor Program Boulder Colorado hurricanes' },
    // Contact (the form and email address; the social links are in every footer)
    { page: 'Contact', url: 'contact.html', title: 'Contact — Connect with me', text: 'email oguejiofor.n.chibueze@gmail.com gmail contact form message reach out YouTube X (formerly Twitter) linkedin substack social' }
  ];

  var escapeHtml = function(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };

  // The search panel floats over the content, opened by the toolbar's search
  // button; it is built on first use.
  var $searchOverlay = null;

  var searchIsOpen = function() {
    return !!$searchOverlay && $searchOverlay.hasClass('active');
  };

  var closeSearch = function() {
    if ($searchOverlay) {
      $searchOverlay.removeClass('active');
    }
    $('#search-toggle').attr('aria-expanded', 'false');
  };

  var renderResults = function(query) {
    var $results = $searchOverlay.find('.site-search-results');
    $results.empty();
    var q = $.trim(query).toLowerCase();
    if (!q) {
      return;
    }
    var matches = $.grep(searchIndex, function(entry) {
      return (entry.title + ' ' + entry.text).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 12);
    if (!matches.length) {
      $results.append($('<li class="site-search-empty"></li>').text('No results for “' + query + '”'));
      return;
    }
    $.each(matches, function(i, entry) {
      var snippetHtml = '';
      var idx = entry.text.toLowerCase().indexOf(q);
      if (idx !== -1) {
        var start = Math.max(0, idx - 50);
        var end = Math.min(entry.text.length, idx + q.length + 50);
        snippetHtml = '<span class="site-search-snippet">' +
          (start > 0 ? '…' : '') +
          escapeHtml(entry.text.slice(start, idx)) +
          '<mark>' + escapeHtml(entry.text.slice(idx, idx + q.length)) + '</mark>' +
          escapeHtml(entry.text.slice(idx + q.length, end)) +
          (end < entry.text.length ? '…' : '') +
          '</span>';
      }
      $results.append(
        '<li><a href="' + entry.url + '">' +
        '<span class="site-search-page">' + escapeHtml(entry.page) + '</span>' +
        '<span class="site-search-title">' + escapeHtml(entry.title) + '</span>' +
        snippetHtml +
        '</a></li>'
      );
    });
  };

  var buildSearchOverlay = function() {
    $searchOverlay = $(
      '<div class="site-search-overlay" role="dialog" aria-label="Site search">' +
      '<div class="site-search-box">' +
      '<div class="site-search-input-wrap">' +
      '<input type="text" class="site-search-input" placeholder="Search this site…" aria-label="Search this site" autocomplete="off">' +
      '<button type="button" class="site-search-close" aria-label="Close search">&times;</button>' +
      '</div>' +
      '<ul class="site-search-results"></ul>' +
      '</div>' +
      '</div>'
    ).appendTo('body');
    $searchOverlay.find('.site-search-close').click(closeSearch);
    $searchOverlay.find('.site-search-input').on('input', function() {
      renderResults($(this).val());
    }).on('keydown', function(e) {
      if (e.key === 'Enter') {
        var first = $searchOverlay.find('.site-search-results li a').first();
        if (first.length) {
          window.location.href = first.attr('href');
        }
      }
    });
  };

  var openSearch = function() {
    if (!$searchOverlay) {
      buildSearchOverlay();
    }
    $searchOverlay.addClass('active');
    $('#search-toggle').attr('aria-expanded', 'true');
    $searchOverlay.find('.site-search-input').val('').trigger('focus');
    $searchOverlay.find('.site-search-results').empty();
  };

  // The toolbar's search button toggles the panel (in the phone menu it closes
  // the menu first)
  $('#search-toggle').click(function(e) {
    e.preventDefault();
    closeMenu(false);
    if (searchIsOpen()) {
      closeSearch();
    } else {
      openSearch();
    }
  });

  // Clicking anywhere outside the panel closes it
  $(document).on('click', function(e) {
    if (searchIsOpen() && !$(e.target).closest('.site-search-box, #search-toggle').length) {
      closeSearch();
    }
  });

  // Escape closes the search panel first, then the phone menu. Focus returns
  // to the search button, or to the menu button when the toolbar is hidden.
  $(document).keydown(function(e) {
    if (e.key !== 'Escape') {
      return;
    }
    if (searchIsOpen()) {
      closeSearch();
      if (window.innerWidth >= RAIL_MIN) {
        $('#search-toggle').trigger('focus');
      } else {
        $menuToggle.trigger('focus');
      }
    } else if (menuIsOpen()) {
      closeMenu(true);
    }
  });

})(jQuery);
