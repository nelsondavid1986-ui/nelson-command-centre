(function () {
  "use strict";

  var TZ = "Asia/Kuala_Lumpur";
  var WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  var state = {
    view: "month",
    cursor: null,
    today: null,
    selectedDay: null,
    events: [],
    deadlines: [],
    usingSample: false,
    clashes: [],
    clashIds: {}
  };

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function ymdFromUtcDate(dt) {
    return dt.getUTCFullYear() + "-" + pad(dt.getUTCMonth() + 1) + "-" + pad(dt.getUTCDate());
  }

  function addDays(ymd, days) {
    var parts = ymd.split("-").map(Number);
    return ymdFromUtcDate(new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + days)));
  }

  function weekdayMon0(ymd) {
    var parts = ymd.split("-").map(Number);
    var dow = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2])).getUTCDay();
    return (dow + 6) % 7;
  }

  function startOfWeek(ymd) {
    return addDays(ymd, -weekdayMon0(ymd));
  }

  function monthStart(ymd) {
    return ymd.slice(0, 8) + "01";
  }

  function addMonths(ymd, delta) {
    var parts = ymd.split("-").map(Number);
    var dt = new Date(Date.UTC(parts[0], parts[1] - 1 + delta, 1));
    return ymdFromUtcDate(dt);
  }

  function compareYmd(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }

  function maxYmd(a, b) {
    return a > b ? a : b;
  }

  function minYmd(a, b) {
    return a < b ? a : b;
  }

  function mytParts(date) {
    var fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
      weekday: "short"
    });
    var map = {};
    fmt.formatToParts(date).forEach(function (part) {
      map[part.type] = part.value;
    });
    return map;
  }

  function todayYmd() {
    var p = mytParts(new Date());
    return p.year + "-" + p.month + "-" + p.day;
  }

  function mytMidnightMs(ymd) {
    return Date.parse(ymd + "T00:00:00+08:00");
  }

  function formatLongDate(ymd) {
    var parts = ymd.split("-").map(Number);
    var dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 4, 0, 0));
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(dt);
  }

  function formatShortDate(ymd) {
    var parts = ymd.split("-").map(Number);
    return parts[2] + " " + MONTHS[parts[1] - 1].slice(0, 3) + " " + parts[0];
  }

  function formatTime(iso) {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(new Date(iso));
  }

  function plainText(value) {
    return String(value || "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function inferCategory(event) {
    var title = String(event.title || "").toLowerCase();
    if (
      title.indexOf("blood") !== -1 ||
      title.indexOf("clinic") !== -1 ||
      title.indexOf("dentist") !== -1 ||
      title.indexOf("doktor") !== -1 ||
      title.indexOf("fasting") !== -1 ||
      title.indexOf("rest day") !== -1
    ) {
      return "health";
    }
    if (
      title.indexOf("training") !== -1 ||
      title.indexOf("ubbl") !== -1 ||
      title.indexOf("pan elite") !== -1
    ) {
      return "training";
    }
    if (
      event.calendar === "UTM" ||
      title.indexOf("mesyuarat") !== -1 ||
      title.indexOf("exam") !== -1 ||
      title.indexOf("lapor diri") !== -1 ||
      title.indexOf("break") !== -1
    ) {
      return "academic";
    }
    return "personal";
  }

  function categoryLabel(id) {
    return {
      health: "Health",
      training: "Training and work",
      academic: "UTM / academic",
      personal: "Personal"
    }[id];
  }

  function isTbc(event) {
    var blob = (String(event.title || "") + " " + String(event.description || "")).toLowerCase();
    return /\btbc\b/.test(blob) || blob.indexOf("to be confirmed") !== -1;
  }

  function normalizeEvent(raw, index) {
    var allDay = Boolean(raw.allDay) || /^\d{4}-\d{2}-\d{2}$/.test(raw.start);
    var startYmd;
    var endYmdExclusive;
    var startMs;
    var endMs;

    if (allDay) {
      startYmd = raw.start;
      endYmdExclusive = raw.end || addDays(raw.start, 1);
      startMs = mytMidnightMs(startYmd);
      endMs = mytMidnightMs(endYmdExclusive);
    } else {
      startMs = Date.parse(raw.start);
      endMs = Date.parse(raw.end || raw.start);
      var startParts = mytParts(new Date(startMs));
      startYmd = startParts.year + "-" + startParts.month + "-" + startParts.day;
      var endMinus = new Date(Math.max(startMs, endMs - 1));
      var endParts = mytParts(endMinus);
      endYmdExclusive = addDays(endParts.year + "-" + endParts.month + "-" + endParts.day, 1);
    }

    var event = {
      id: "e" + index,
      calendar: raw.calendar || "",
      title: raw.title || "(Untitled)",
      start: raw.start,
      end: raw.end,
      allDay: allDay,
      location: raw.location || "",
      description: raw.description || "",
      startYmd: startYmd,
      endYmdExclusive: endYmdExclusive,
      lastYmd: addDays(endYmdExclusive, -1),
      startMs: startMs,
      endMs: endMs,
      category: null,
      tbc: false
    };
    event.category = inferCategory(event);
    event.tbc = isTbc(event);
    event.multiDay = event.lastYmd !== event.startYmd;
    return event;
  }

  function occursOn(event, ymd) {
    return compareYmd(ymd, event.startYmd) >= 0 && compareYmd(ymd, event.endYmdExclusive) < 0;
  }

  function overlaps(a, b) {
    return a.startMs < b.endMs && b.startMs < a.endMs;
  }

  function detectClashes(events) {
    var clashes = [];
    var ids = {};
    for (var i = 0; i < events.length; i += 1) {
      for (var j = i + 1; j < events.length; j += 1) {
        if (overlaps(events[i], events[j])) {
          clashes.push([events[i], events[j]]);
          ids[events[i].id] = true;
          ids[events[j].id] = true;
        }
      }
    }
    return { clashes: clashes, ids: ids };
  }

  function eventTimeLabel(event) {
    if (event.allDay) {
      if (event.multiDay) {
        return formatShortDate(event.startYmd) + " – " + formatShortDate(event.lastYmd);
      }
      return "All day";
    }
    var start = formatTime(event.start);
    var end = event.end ? formatTime(event.end) : "";
    return end && end !== start ? start + "–" + end : start;
  }

  function daysInMonthGrid(cursorYmd) {
    var first = monthStart(cursorYmd);
    var gridStart = startOfWeek(first);
    var days = [];
    for (var i = 0; i < 42; i += 1) days.push(addDays(gridStart, i));
    return days;
  }

  function eventsOnDay(ymd) {
    return state.events.filter(function (event) {
      return occursOn(event, ymd);
    }).sort(sortEvents);
  }

  function sortEvents(a, b) {
    if (a.allDay !== b.allDay) return a.allDay ? -1 : 1;
    if (a.startMs !== b.startMs) return a.startMs - b.startMs;
    return a.title.localeCompare(b.title);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function eventClasses(event, extra) {
    var cls = [extra, event.category];
    if (state.clashIds[event.id]) cls.push("clash");
    if (event.tbc) cls.push("tbc");
    return cls.join(" ");
  }

  function bindEventButton(node, event) {
    node.type = "button";
    node.addEventListener("click", function (ev) {
      ev.stopPropagation();
      openDetail(event);
    });
  }

  function openDetail(event) {
    var dialog = document.getElementById("detail");
    document.getElementById("detailKicker").textContent =
      categoryLabel(event.category) + " · " + event.calendar;
    document.getElementById("detailTitle").textContent = event.title;
    var meta = document.getElementById("detailMeta");
    meta.innerHTML = "";
    [
      ["When", event.allDay
        ? (event.multiDay
          ? formatLongDate(event.startYmd) + " – " + formatLongDate(event.lastYmd)
          : formatLongDate(event.startYmd) + " · all day · MYT")
        : formatLongDate(event.startYmd) + " · " + eventTimeLabel(event) + " MYT"],
      ["Location", event.location || "—"],
      ["Flags", [
        state.clashIds[event.id] ? "Clash" : "",
        event.tbc ? "TBC" : ""
      ].filter(Boolean).join(" · ") || "None"]
    ].forEach(function (row) {
      meta.appendChild(el("dt", "", row[0]));
      meta.appendChild(el("dd", "", row[1]));
    });
    document.getElementById("detailBody").textContent = plainText(event.description) || "No description.";
    if (typeof dialog.showModal === "function") dialog.showModal();
  }

  function layoutWeekBars(weekStart) {
    var weekEnd = addDays(weekStart, 7);
    var spanning = state.events.filter(function (event) {
      return (event.allDay || event.multiDay) &&
        compareYmd(event.startYmd, weekEnd) < 0 &&
        compareYmd(event.endYmdExclusive, weekStart) > 0;
    }).sort(function (a, b) {
      if (a.startYmd !== b.startYmd) return compareYmd(a.startYmd, b.startYmd);
      return b.lastYmd.localeCompare(a.lastYmd);
    });

    var lanes = [];
    return spanning.map(function (event) {
      var startCol = weekdayMon0(maxYmd(event.startYmd, weekStart));
      var endCol = weekdayMon0(minYmd(event.lastYmd, addDays(weekStart, 6)));
      var lane = 0;
      while (lanes[lane] && lanes[lane] > startCol) lane += 1;
      lanes[lane] = endCol + 1;
      return {
        event: event,
        startCol: startCol,
        endCol: endCol,
        lane: lane,
        continuesLeft: compareYmd(event.startYmd, weekStart) < 0,
        continuesRight: compareYmd(event.lastYmd, addDays(weekStart, 6)) > 0
      };
    });
  }

  function renderMonth() {
    var stage = document.getElementById("stage");
    stage.innerHTML = "";
    var wrap = el("div", "month-grid");
    var dow = el("div", "dow");
    WEEKDAYS.forEach(function (name) {
      dow.appendChild(el("span", "", name));
    });
    wrap.appendChild(dow);

    var days = daysInMonthGrid(state.cursor);
    var month = state.cursor.slice(0, 7);

    for (var w = 0; w < 6; w += 1) {
      var weekStart = days[w * 7];
      var bars = layoutWeekBars(weekStart);
      var laneCount = bars.reduce(function (max, bar) {
        return Math.max(max, bar.lane + 1);
      }, 0);

      var block = el("div", "week-block");
      var nums = el("div", "week-nums");
      var lanes = el("div", "week-lanes");
      var timedRow = el("div", "week-timed");

      for (var d = 0; d < 7; d += 1) {
        var ymd = days[w * 7 + d];
        var outside = ymd.slice(0, 7) === month ? "" : " outside";
        var todayCls = ymd === state.today ? " today" : "";
        var day = el("div", "day" + outside + todayCls + (ymd === state.selectedDay ? " selected" : ""));
        day.setAttribute("data-day", ymd);
        var num = el("div", "day-num");
        num.appendChild(el("span", "", String(Number(ymd.slice(8)))));
        if (ymd === state.today) num.appendChild(el("span", "today-mark", "Today"));
        day.appendChild(num);
        day.addEventListener("click", function () {
          state.selectedDay = ymd;
          render();
        });
        nums.appendChild(day);
      }

      bars.forEach(function (placed) {
        var bar = el("button", eventClasses(placed.event, "bar" +
          (placed.continuesLeft ? " continues-left" : "") +
          (placed.continuesRight ? " continues-right" : "")));
        bar.style.gridColumn = (placed.startCol + 1) + " / " + (placed.endCol + 2);
        bar.style.gridRow = String(placed.lane + 1);
        bar.textContent = (placed.continuesLeft ? "← " : "") + placed.event.title;
        bar.title = placed.event.title;
        bindEventButton(bar, placed.event);
        lanes.appendChild(bar);
      });

      for (d = 0; d < 7; d += 1) {
        ymd = days[w * 7 + d];
        outside = ymd.slice(0, 7) === month ? "" : " outside";
        todayCls = ymd === state.today ? " today" : "";
        var cell = el("div", "timed-cell" + outside + todayCls + (ymd === state.selectedDay ? " selected" : ""));
        cell.addEventListener("click", function () {
          state.selectedDay = ymd;
          render();
        });
        var timed = eventsOnDay(ymd).filter(function (event) {
          return !event.allDay && !event.multiDay;
        });
        timed.slice(0, 3).forEach(function (event) {
          var chip = el("button", eventClasses(event, "chip"), formatTime(event.start) + " " + event.title);
          bindEventButton(chip, event);
          cell.appendChild(chip);
        });
        if (timed.length > 3) {
          cell.appendChild(el("span", "more", "+" + (timed.length - 3) + " more"));
        }
        timedRow.appendChild(cell);
      }

      block.appendChild(nums);
      if (laneCount) block.appendChild(lanes);
      block.appendChild(timedRow);
      wrap.appendChild(block);
    }
    stage.appendChild(wrap);
    stage.appendChild(renderSelectedDay());
  }

  function renderSelectedDay() {
    var ymd = state.selectedDay || state.today;
    var box = el("section", "selected-day");
    box.appendChild(el("h3", "", formatLongDate(ymd)));
    var items = eventsOnDay(ymd);
    if (!items.length) {
      box.appendChild(el("p", "empty", "No events on this day."));
      return box;
    }
    items.forEach(function (event) {
      var item = el("button", eventClasses(event, "agenda-item"));
      item.appendChild(el("div", "agenda-time", eventTimeLabel(event)));
      var body = el("div");
      body.appendChild(el("strong", "", event.title));
      body.appendChild(el("div", "", categoryLabel(event.category) + " · " + event.calendar));
      item.appendChild(body);
      bindEventButton(item, event);
      box.appendChild(item);
    });
    return box;
  }

  function renderWeek() {
    var stage = document.getElementById("stage");
    stage.innerHTML = "";
    var weekStart = startOfWeek(state.cursor);
    var wrap = el("div", "week-view");
    var cols = el("div", "week-cols");

    for (var i = 0; i < 7; i += 1) {
      var ymd = addDays(weekStart, i);
      var col = el("div", "week-col" + (ymd === state.today ? " today" : ""));
      col.appendChild(el("h3", "", WEEKDAYS[i] + " " + Number(ymd.slice(8))));
      eventsOnDay(ymd).forEach(function (event) {
        var item = el("button", eventClasses(event, "week-event"));
        item.appendChild(el("strong", "", event.title));
        item.appendChild(el("div", "", eventTimeLabel(event)));
        bindEventButton(item, event);
        col.appendChild(item);
      });
      cols.appendChild(col);
    }
    wrap.appendChild(cols);
    stage.appendChild(wrap);
  }

  function renderAgenda() {
    var stage = document.getElementById("stage");
    stage.innerHTML = "";
    var wrap = el("div", "agenda");
    var month = state.cursor.slice(0, 7);
    var grouped = {};
    state.events.forEach(function (event) {
      var cursor = event.startYmd;
      while (compareYmd(cursor, event.endYmdExclusive) < 0) {
        if (cursor.slice(0, 7) === month) {
          if (!grouped[cursor]) grouped[cursor] = [];
          if (grouped[cursor].indexOf(event) === -1) grouped[cursor].push(event);
        }
        cursor = addDays(cursor, 1);
      }
    });
    var keys = Object.keys(grouped).sort();
    if (!keys.length) {
      wrap.appendChild(el("p", "empty", "No events in this month."));
    }
    keys.forEach(function (ymd) {
      var block = el("section", "agenda-day" + (ymd === state.today ? " today" : ""));
      block.appendChild(el("h3", "", formatLongDate(ymd)));
      grouped[ymd].sort(sortEvents).forEach(function (event) {
        var item = el("button", eventClasses(event, "agenda-item"));
        item.appendChild(el("div", "agenda-time", eventTimeLabel(event)));
        var body = el("div");
        body.appendChild(el("strong", "", event.title));
        body.appendChild(el("div", "", categoryLabel(event.category) + " · " + event.calendar));
        item.appendChild(body);
        bindEventButton(item, event);
        block.appendChild(item);
      });
      wrap.appendChild(block);
    });
    stage.appendChild(wrap);
  }

  function renderUpcoming() {
    var root = document.getElementById("upcoming");
    root.innerHTML = "";
    var tomorrow = addDays(state.today, 1);
    for (var i = 0; i < 7; i += 1) {
      var ymd = addDays(state.today, i);
      var items = eventsOnDay(ymd);
      var block = el("div", "upcoming-day");
      block.appendChild(el("h3", "", (i === 0 ? "Today · " : i === 1 ? "Tomorrow · " : "") + formatShortDate(ymd)));
      if (!items.length) {
        block.appendChild(el("p", "empty", ymd === tomorrow ? "No events tomorrow." : "No events."));
      }
      items.forEach(function (event) {
        var btn = el("button", eventClasses(event, "upcoming-item" + (ymd === tomorrow ? " tomorrow" : "")));
        if (ymd === tomorrow) btn.appendChild(el("span", "remind-label", "Day-before reminder"));
        btn.appendChild(el("strong", "", event.title));
        btn.appendChild(el("div", "", eventTimeLabel(event)));
        bindEventButton(btn, event);
        block.appendChild(btn);
      });
      root.appendChild(block);
    }
  }

  function deadlineDueYmd(item) {
    if (item.allDay || /^\d{4}-\d{2}-\d{2}$/.test(item.due)) return item.due;
    var p = mytParts(new Date(item.due));
    return p.year + "-" + p.month + "-" + p.day;
  }

  function daysRemaining(item) {
    var due = deadlineDueYmd(item);
    var start = mytMidnightMs(state.today);
    var end = mytMidnightMs(due);
    return Math.round((end - start) / 86400000);
  }

  function renderDeadlines() {
    var root = document.getElementById("deadlines");
    root.innerHTML = "";
    state.deadlines.forEach(function (item) {
      var remaining = daysRemaining(item);
      var li = el("li", "deadline" + (remaining <= 7 && remaining >= 0 ? " soon" : "") + (remaining < 0 ? " overdue" : ""));
      var left = el("div");
      left.appendChild(el("strong", "", item.title));
      var dueLabel = item.allDay || /^\d{4}-\d{2}-\d{2}$/.test(item.due)
        ? formatShortDate(item.due)
        : formatShortDate(deadlineDueYmd(item)) + " · " + formatTime(item.due) + " MYT";
      left.appendChild(el("span", "", dueLabel));
      var right = el("div", "days");
      if (remaining < 0) {
        right.appendChild(document.createTextNode(String(Math.abs(remaining))));
        right.appendChild(el("small", "", "days overdue"));
      } else if (remaining === 0) {
        right.appendChild(document.createTextNode("0"));
        right.appendChild(el("small", "", "due today"));
      } else {
        right.appendChild(document.createTextNode(String(remaining)));
        right.appendChild(el("small", "", remaining === 1 ? "day left" : "days left"));
      }
      li.appendChild(left);
      li.appendChild(right);
      root.appendChild(li);
    });
  }

  function renderFlags() {
    var root = document.getElementById("flags");
    root.innerHTML = "";
    var tbcEvents = state.events.filter(function (event) { return event.tbc; });
    if (!state.clashes.length && !tbcEvents.length) {
      root.appendChild(el("p", "empty", "No clashes or TBC items in the loaded events."));
      return;
    }
    state.clashes.forEach(function (pair) {
      var flag = el("div", "flag");
      flag.appendChild(el("strong", "", "Clash"));
      flag.appendChild(el("p", "", pair[0].title.replace(/\.$/, "") + " overlaps " + pair[1].title.replace(/\.$/, "") + "."));
      root.appendChild(flag);
    });
    tbcEvents.forEach(function (event) {
      var flag = el("div", "flag");
      flag.appendChild(el("strong", "", "TBC"));
      flag.appendChild(el("p", "", event.title + " is still unconfirmed."));
      root.appendChild(flag);
    });
  }

  function periodLabel() {
    if (state.view === "week") {
      var start = startOfWeek(state.cursor);
      var end = addDays(start, 6);
      return formatShortDate(start) + " – " + formatShortDate(end);
    }
    var parts = state.cursor.split("-").map(Number);
    return MONTHS[parts[1] - 1] + " " + parts[0];
  }

  function renderClock() {
    var p = mytParts(new Date());
    document.getElementById("clock").textContent =
      p.weekday + " " + Number(p.day) + " " + MONTHS[Number(p.month) - 1] + " " + p.year +
      " · " + p.hour + ":" + p.minute + " MYT";
  }

  function render() {
    document.getElementById("periodLabel").textContent = periodLabel();
    document.querySelectorAll(".view-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-view") === state.view;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (state.view === "month") renderMonth();
    else if (state.view === "week") renderWeek();
    else renderAgenda();
    renderUpcoming();
    renderDeadlines();
    renderFlags();
    document.getElementById("sampleBanner").hidden = !state.usingSample;
    document.getElementById("dataStatus").textContent = state.usingSample
      ? "Sample data · " + state.events.length + " events"
      : "Live export · " + state.events.length + " events";
  }

  function shift(delta) {
    if (state.view === "week") state.cursor = addDays(state.cursor, delta * 7);
    else state.cursor = addMonths(monthStart(state.cursor), delta);
    render();
  }

  function fetchJson(path) {
    return fetch(path, { cache: "no-store" }).then(function (res) {
      if (!res.ok) throw new Error("missing");
      return res.json();
    });
  }

  function loadDeadlines() {
    return fetchJson("data/deadlines.json").catch(function () {
      return window.NELSON_DEADLINES || [];
    });
  }

  function loadEvents() {
    return fetchJson("data/events.json").then(function (data) {
      state.usingSample = false;
      return data;
    }).catch(function () {
      if (window.NELSON_EVENTS && window.NELSON_EVENTS.length) {
        state.usingSample = false;
        return window.NELSON_EVENTS;
      }
      return fetchJson("data/events.sample.json").catch(function () {
        return window.NELSON_SAMPLE_EVENTS || [];
      }).then(function (data) {
        state.usingSample = true;
        return data;
      });
    });
  }

  function init() {
    state.today = todayYmd();
    state.cursor = state.today;
    state.selectedDay = state.today;
    renderClock();
    setInterval(renderClock, 30000);

    document.querySelectorAll(".view-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.view = btn.getAttribute("data-view");
        render();
      });
    });
    document.getElementById("prevBtn").addEventListener("click", function () { shift(-1); });
    document.getElementById("nextBtn").addEventListener("click", function () { shift(1); });
    document.getElementById("todayBtn").addEventListener("click", function () {
      state.today = todayYmd();
      state.cursor = state.today;
      state.selectedDay = state.today;
      render();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft") shift(-1);
      if (ev.key === "ArrowRight") shift(1);
    });

    Promise.all([loadEvents(), loadDeadlines()]).then(function (pair) {
      state.events = (pair[0] || []).map(normalizeEvent);
      state.deadlines = pair[1] || [];
      var clash = detectClashes(state.events);
      state.clashes = clash.clashes;
      state.clashIds = clash.ids;
      render();
    }).catch(function (err) {
      document.getElementById("stage").textContent = "Could not load calendar data.";
      console.error(err);
    });
  }

  init();
})();
