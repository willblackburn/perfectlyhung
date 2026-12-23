(function () {
  var mapEl = document.getElementById("locations-map");
  if (!mapEl || typeof L === "undefined") return;

  var londonCenter = [51.5074, -0.1278];
  var londonBounds = L.latLngBounds(
    [51.2868, -0.5104],
    [51.6919, 0.334]
  );
  var map = null;
  var fittedZoom = 10;

  function getFittedZoom() {
    return mapEl.clientWidth < 520 ? 9 : 10;
  }

  function applyLondonView(resetView) {
    if (!map) return;
    map.invalidateSize();
    fittedZoom = getFittedZoom();
    map.setMinZoom(fittedZoom);
    map.setMaxBounds(londonBounds.pad(0.12));
    if (resetView || map.getZoom() < fittedZoom) {
      map.setView(londonCenter, fittedZoom, { animate: false });
    }
  }

  function initMap() {
    if (map) {
      applyLondonView(false);
      return;
    }
    if (mapEl.clientWidth < 40 || mapEl.clientHeight < 40) {
      window.requestAnimationFrame(initMap);
      return;
    }

    map = L.map(mapEl, {
      scrollWheelZoom: false,
      doubleClickZoom: true,
      boxZoom: false,
      zoomControl: true,
      attributionControl: true,
      maxBoundsViscosity: 1,
      zoomSnap: 1,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    L.circle(londonCenter, {
      radius: 20000,
      color: "#cf7c45",
      weight: 2,
      opacity: 0.72,
      fillColor: "#cf7c45",
      fillOpacity: 0.07,
    }).addTo(map);

    applyLondonView(true);
    window.setTimeout(function () {
      applyLondonView(true);
    }, 200);
  }

  function start() {
    initMap();
    window.addEventListener("resize", function () {
      applyLondonView(false);
    });

    if ("ResizeObserver" in window) {
      new ResizeObserver(function () {
        applyLondonView(false);
      }).observe(mapEl);
    }
  }

  if (document.readyState === "complete") {
    start();
  } else {
    window.addEventListener("load", start);
  }
})();
