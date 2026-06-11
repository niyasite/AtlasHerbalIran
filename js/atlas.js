const map = L.map('map').setView([32.5, 53.5], 5);
L.tileLayer(
  'https://{s}.basemapes.cartocdn.com/light_all/{z}/{x}{r}.png',
  {
    attribution: '© OpenStreetMap © CARTO'
  }
).addTo(map);

fetch('data/provinces.geojson')
  .then(response => response.json())
  .then(data => {

    console.log("atlas loaded");

    L.geoJSON(data, {

      style: {
        color: '#1B5E20',
        weight: 2,
        fillColor: '#66BB6A',
        fillOpacity: 0.5
      },

      onEachFeature: function(feature, layer) {

        console.log(feature.properties);

        const provinceName =
          feature.properties.NAME_1 ||
          feature.properties.name ||
          feature.properties["name:fa"] ||
          "استان";

        layer.bindTooltip(provinceName, {
          sticky: true
        });

        layer.on({

          mouseover: function(e) {

            e.target.setStyle({
              fillColor: '#2E7D32',
              weight: 3
            });

          },

          mouseout: function(e) {

            e.target.setStyle({
              fillColor: '#66BB6A',
              weight: 2
            });

          },

          click: function() {


            window.location.href =
              `plants.html?province=${encodeURIComponent(provinceName)}`;

          }

        });

      }

    }).addTo(map);

  })
  .catch(error => {

    console.error(error);
    alert("خطا در بارگذاری نقشه");

  });
