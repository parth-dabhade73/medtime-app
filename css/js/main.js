// MedTime - main.js
$(function () {
  var KEY = "medtime-v1";
  var CIRC = 163.4;          // circumference of the progress ring
  var toastTimer;

  var defaults = [
    { id: 1, name: "Metformin",  note: "500 mg, after breakfast", when: "Morning", done: false },
    { id: 2, name: "Vitamin D3", note: "1 capsule, with water",   when: "Morning", done: false },
    { id: 3, name: "Amlodipine", note: "5 mg, 8:00 PM",           when: "Evening", done: false }
  ];

  var meds = load();

  function load() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && saved.length) return saved;
    } catch (e) {}
    return defaults;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(meds)); } catch (e) {}
  }
  function esc(s) { return $("<div>").text(s).html(); }

  function rowHTML(m, isNew) {
    return '<button class="dose' + (m.done ? " done" : "") + (isNew ? " item-in" : "") + '" data-id="' + m.id + '">' +
      '<span class="dot' + (m.when === "Evening" ? "" : " alt") + '"></span>' +
      '<span class="info"><b>' + esc(m.name) + '</b><small>' + esc(m.note) + '</small></span>' +
      '<span class="tick"></span></button>';
  }

  function render(newId) {
    ["Morning", "Evening"].forEach(function (w) {
      var html = meds.filter(function (m) { return m.when === w; })
                     .map(function (m) { return rowHTML(m, m.id === newId); }).join("");
      $("#list" + w).html(html || '<p class="empty">Nothing here yet.</p>');
    });
    updateRing();
  }

  function updateRing() {
    var done = meds.filter(function (m) { return m.done; }).length;
    var total = meds.length;
    $("#arc").css("stroke-dashoffset", CIRC * (1 - (total ? done / total : 0)));
    $("#progress").text(done + " of " + total + " taken");

    var next = meds.filter(function (m) { return !m.done; })[0];
    $("#nextDose").text(next ? "Next: " + next.name : "All done for today");
  }

  function toast(text) {
    $("#toast").text(text).addClass("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { $("#toast").removeClass("show"); }, 1800);
  }

  // slide between screens
  function go(i) {
    $("#track").css("transform", "translateX(-" + (i * 33.3333) + "%)");
    $("#ind").css("transform", "translateX(" + (i * 100) + "%)");
    $(".tabs button").removeClass("on").eq(i).addClass("on");
    $(".screen").each(function (n) { $(this).prop("inert", n !== i); });
    $(".phone").toggleClass("show-supply", i === 2);
  }

  // tick a dose (no re-render, so the check animation plays)
  $(".screen").on("click", ".dose", function () {
    var id = Number($(this).data("id"));
    var m = meds.filter(function (x) { return x.id === id; })[0];
    m.done = !m.done;
    $(this).toggleClass("done", m.done).removeClass("pop");
    void this.offsetWidth;                          // restart the pop animation
    $(this).addClass("pop");
    save();
    updateRing();
    if (m.done) toast(m.name + " marked as taken");
  });

  $("#resetDay").on("click", function () {
    meds.forEach(function (m) { m.done = false; });
    save(); render();
  });

  $(".tabs").on("click", "button", function () { go($(this).index() - 1); });   // -1 because of the .ind span

  $("#when").on("click", "button", function () {
    $("#when button").removeClass("active");
    $(this).addClass("active");
  });

  $("#saveMed").on("click", function () {
    var name = $.trim($("#medName").val());
    if (!name) { $("#msg").text("Please enter a medicine name."); return; }
    $("#msg").text("");

    var m = {
      id: Date.now(),
      name: name,
      note: $.trim($("#medNote").val()) || "1 dose",
      when: $("#when .active").text(),
      done: false
    };
    meds.push(m);
    save();
    $("#medName, #medNote").val("");
    render(m.id);
    go(0);
    toast(name + " added to Today");
  });

  render();
  go(0);
});