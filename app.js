document.addEventListener("DOMContentLoaded", function () {

  /* ── SERVICE DATA ── */
  const SERVICES = [
    {
      cat: "Pestañas",
      items: [
        { name: "Lash lifting",               price: 80  },
        { name: "Extensiones clásicas",        price: 70  },
        { name: "Extensiones híbridas",        price: 85  },
        { name: "Volumen ruso",                price: 130 },
        { name: "Volumen tecnológico 3D",      price: 90  },
        { name: "Volumen tecnológico 5D",      price: 100 },
        { name: "Extensiones rimel",           price: 80  },
        { name: "Ala de ángel",               price: 90  },
        { name: "Wispy",                       price: 100 },
        { name: "Anime",                       price: 90  },
        { name: "Hawaianas",                   price: 85  },
      ]
    },
    {
      cat: "Cejas",
      items: [
        { name: "Laminado de cejas",           price: null },
        { name: "Aplicación de henna",         price: 40   },
        { name: "Depilación hindo de rostro",  price: 40   },
        { name: "Depilación con cera de rostro", price: 45 },
      ]
    },
    {
      cat: "Uñas",
      items: [
        { name: "Uñas gel",         price: 50 },
        { name: "Uñas rubber",      price: 70 },
        { name: "Builder gel",      price: 80 },
        { name: "Polygel / Acrílico", price: 90 },
      ]
    }
  ];

  /* ── BUILD SERVICE GRID ── */
  const mainContent = document.getElementById("main-content");

  SERVICES.forEach(function (cat) {
    const section = document.createElement("div");
    section.className = "cat-section";

    const header = document.createElement("div");
    header.className = "cat-header";
    header.innerHTML =
      '<span class="cat-title">' + cat.cat + '</span>' +
      '<span class="cat-line"></span>';

    const count = document.createElement("div");
    count.className = "cat-count";
    count.textContent = cat.items.length + " servicio" + (cat.items.length !== 1 ? "s" : "");

    const grid = document.createElement("div");
    grid.className = "service-grid";

    cat.items.forEach(function (svc) {
      const card = document.createElement("div");
      card.className = "svc-card";

      const priceHtml = svc.price
        ? '<div class="svc-price">' + svc.price + ' <small>soles</small></div>'
        : '<div class="svc-price" style="font-size:0.9rem;color:#4e3519">Cotizar</div>';

      card.innerHTML =
        '<div class="svc-name">' + svc.name + '</div>' +
        priceHtml +
        '<span class="svc-cta">Agendar →</span>';

      card.addEventListener("click", function () {
        openModal(svc.name, svc.price, cat.cat);
      });

      grid.appendChild(card);
    });

    section.appendChild(header);
    section.appendChild(count);
    section.appendChild(grid);
    mainContent.appendChild(section);
  });

  // Disclaimer note
  const note = document.createElement("div");
  note.className = "note-strip";
  note.textContent = "Los precios no incluyen diseños. Envía referencia para cotizarlo.";
  mainContent.appendChild(note);

  /* ── POPULATE TIME SELECT ── */
  const timeSelect = document.getElementById("f-time");
  for (let h = 8; h <= 17; h++) {
    const hh = h < 10 ? "0" + h : "" + h;
    const opt1 = document.createElement("option");
    opt1.value = hh + ":00";
    opt1.textContent = hh + ":00";
    timeSelect.appendChild(opt1);

    if (h < 17) {
      const opt2 = document.createElement("option");
      opt2.value = hh + ":30";
      opt2.textContent = hh + ":30";
      timeSelect.appendChild(opt2);
    }
  }

  /* ── MODAL LOGIC ── */
  var currentService = null;

  window.openModal = function (name, price, cat) {
    currentService = { name: name, price: price, cat: cat };
    document.getElementById("m-cat").textContent = cat;
    document.getElementById("m-name").textContent = name;
    document.getElementById("m-price").textContent = price
      ? "S/ " + price + " soles"
      : "Precio a cotizar — envía referencia";

    document.getElementById("form-state").style.display = "block";
    document.getElementById("success-state").style.display = "none";
    document.getElementById("booking-form").reset();

    const btn = document.getElementById("submit-btn");
    btn.disabled = false;
    btn.innerHTML = 'Confirmar cita <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';

    document.getElementById("modal").classList.add("open");
    document.body.style.overflow = "hidden";
  };

  window.closeModal = function () {
    document.getElementById("modal").classList.remove("open");
    document.body.style.overflow = "";
  };

  window.handleOverlayClick = function (e) {
    if (e.target === document.getElementById("modal")) {
      closeModal();
    }
  };

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  /* ── FORM SUBMIT ── */
  document.getElementById("booking-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const btn = document.getElementById("submit-btn");
    btn.disabled = true;
    btn.textContent = "Enviando...";

    const formData = {
      name:     document.getElementById("f-name").value,
      phone:    document.getElementById("f-phone").value,
      district: currentService ? currentService.name : "",
      address:  document.getElementById("f-address").value,
      date:     document.getElementById("f-date").value,
      time:     document.getElementById("f-time").value.toString()
    };

    fetch("https://hook.us1.make.com/2jpe9a5at83hleb3lghky0axp939oqpz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(formData, function (key, value) {
        return key === "time" ? String(value) : value;
      })
    })
    .then(function (response) {
      if (!response.ok) throw new Error("Error " + response.status);
      return response.text();
    })
    .then(function () {
      document.getElementById("form-state").style.display = "none";
      document.getElementById("success-state").style.display = "block";
      setTimeout(closeModal, 3000);
    })
    .catch(function () {
      btn.disabled = false;
      btn.innerHTML = 'Confirmar cita <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Hubo un error al enviar los datos. Intenta nuevamente.",
        confirmButtonColor: "#b8932a",
        background: "#fffdf8",
        color: "#3a2c1a"
      });
    });
  });

});
