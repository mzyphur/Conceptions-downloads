/* The home menu, the current section and the word finder on long pages. */
(function () {
  var all = function (what, from) { return [].slice.call((from || document).querySelectorAll(what)); };
  var toggle = document.querySelector(".home-toggle");
  if (toggle) {
    var nav = toggle.closest("nav");
    function closeMenu() { toggle.setAttribute("aria-expanded", "false"); }
    toggle.addEventListener("click", function () {
      toggle.setAttribute("aria-expanded", String(toggle.getAttribute("aria-expanded") !== "true"));
    });
    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target) || event.target.closest("a")) closeMenu();
    });
    document.addEventListener("focusin", function (event) {
      if (!nav.contains(event.target)) closeMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        toggle.focus();
      }
    });
    matchMedia("(max-width:1020px)").addEventListener("change", closeMenu);
  }

  var rail = document.querySelector(".rail"), main = document.getElementById("main");
  function unfold(node) {
    for (; node && node !== main; node = node.parentElement) if (node.tagName === "DETAILS") node.open = true;
  }
  function follow() {
    var target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && main.contains(target)) { unfold(target); target.scrollIntoView(); }
  }
  addEventListener("hashchange", follow);
  if (location.hash) follow();
  if (!rail) return;

  var fold = rail.querySelector("details"), narrow = matchMedia("(max-width:62rem)");
  function fit() { fold.open = !narrow.matches; }
  fit(); narrow.addEventListener("change", fit);
  document.documentElement.classList.add("spied");
  var heads = all("h2[id],h3[id]", main), links = all(".contents a", rail), waiting = false, last;
  function mark() {
    waiting = false;
    var part = "", section = "";
    heads.some(function (head) {
      if (!head.offsetParent && head.tagName === "H3") return false;
      if (head.getBoundingClientRect().top > 150) return true;
      if (head.tagName === "H2") { part = head.id; section = ""; } else section = head.id;
      return false;
    });
    if (part + " " + section === last) return;
    last = part + " " + section;
    links.forEach(function (link) {
      var id = link.getAttribute("href").slice(1), here = id === (section || part);
      if (here) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
      if (link.parentElement.parentElement.parentElement.className === "contents")
        link.parentElement.classList.toggle("here", id === part);
      if (here && !narrow.matches) {
        var box = link.getBoundingClientRect(), frame = rail.getBoundingClientRect();
        if (box.top < frame.top + 60 || box.bottom > frame.bottom - 20)
          rail.scrollTop += box.top - frame.top - frame.height / 2;
      }
    });
  }
  function soon() { if (!waiting) { waiting = true; requestAnimationFrame(mark); } }
  addEventListener("scroll", soon, { passive: true }); addEventListener("resize", soon); mark();
  rail.addEventListener("click", function (event) {
    if (event.target.closest("a") && narrow.matches) fold.open = false;
  });

  var find = rail.querySelector(".find"), field = find.querySelector("input"), list = find.querySelector(".found");
  var count = find.querySelector(".found-count"), menu = rail.querySelector(".contents"), blocks, timer, lit = window.Highlight;
  var more = find.querySelector(".found-more"), left = [], words;
  find.hidden = false;
  function read() {
    var title = "", id = "";
    blocks = all("h2,h3,h4,p,li,tr", main).map(function (node) {
      if (/^H/.test(node.tagName)) { title = node.textContent; id = node.id; }
      // The words of a point that holds a list are its own. The points inside it are blocks of their own.
      var text = node.querySelector("li,p") ? [].filter.call(node.childNodes, function (one) { return !/^([UO]L|P|DIV)$/.test(one.nodeName); })
        .map(function (one) { return one.textContent; }).join("").trim() : node.textContent;
      return { node: node, text: text, low: text.toLowerCase(), title: title, id: id };
    }).filter(function (one) { return one.text; });
  }
  function light(words) {
    if (!lit) return;
    CSS.highlights.delete("found");
    if (!words.length) return;
    var ranges = [], texts = document.createTreeWalker(main, NodeFilter.SHOW_TEXT), node;
    while ((node = texts.nextNode()) && ranges.length < 2000) {
      var low = node.data.toLowerCase();
      words.forEach(function (word) {
        for (var at = low.indexOf(word); at >= 0; at = low.indexOf(word, at + word.length)) {
          var range = new Range(); range.setStart(node, at); range.setEnd(node, at + word.length); ranges.push(range);
        }
      });
    }
    CSS.highlights.set("found", new Highlight(...ranges));
  }
  function search() {
    clearTimeout(timer); timer = 0;
    if (!blocks) read();
    words = field.value.toLowerCase().split(/\s+/).filter(function (word) { return word.length > 1; });
    var hits = words.length ? blocks.filter(function (one) {
      var low = one.low + " " + one.title.toLowerCase();
      return words.every(function (word) { return low.includes(word); }) &&
        words.some(function (word) { return one.low.includes(word); });
    }) : [];
    var groups = new Map();
    hits.forEach(function (hit) {
      var group = groups.get(hit.id) || { hit: hit, named: 0, hits: 0 };
      if (/^H/.test(hit.node.tagName)) group.named = 1; else if (!group.hits++) group.hit = hit;
      groups.set(hit.id, group);
    });
    list.textContent = "";
    left = Array.from(groups.values()).sort(function (a, b) { return b.named - a.named; });
    show();
    menu.hidden = words.length > 0;
    count.textContent = !words.length ? "" : groups.size ? groups.size + (groups.size === 1 ? " section" : " sections") : "Nothing found";
    light(words);
  }
  function show() {
    left.splice(0, 40).forEach(function (group) {
      var link = document.createElement("a"), title = document.createElement("strong"), words_ = document.createElement("span");
      var text = group.hit.text, at = Math.max(0, group.hit.low.indexOf(words[0]) - 40);
      if (at) at = text.indexOf(" ", at) + 1;
      link.href = "#" + group.hit.id; title.textContent = group.hit.title;
      words_.textContent = (at ? "… " : "") + text.slice(at, at + 110).trim() + (text.length > at + 110 ? " …" : "");
      link.append(title, words_);
      link.addEventListener("click", function (event) {
        event.preventDefault(); unfold(group.hit.node);
        history.replaceState(null, "", "#" + group.hit.id);
        group.hit.node.scrollIntoView({ block: "center" });
      });
      list.appendChild(document.createElement("li")).appendChild(link);
    });
    more.hidden = !left.length;
    more.textContent = "Show next " + Math.min(40, left.length);
  }
  more.addEventListener("click", function () {
    var at = list.children.length;
    show();
    list.children[at].firstChild.focus();
  });
  field.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(search, 120); });
  field.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { field.value = ""; search(); }
    if (event.key === "Enter") {
      if (timer) search();
      if (list.firstChild) list.firstChild.firstChild.click();
    }
  });
})();

(function () {
  const box = document.querySelector(".why-search");
  if (!box) return;
  const page = box.closest("main");
  box.hidden = false;
  const input = box.querySelector("input");
  const count = box.querySelector(".found-count");
  let matches = [], current = -1;
  function select(index) {
    if (current >= 0) matches[current].classList.remove("current");
    current = index;
    const hit = matches[index];
    hit.classList.add("current");
    count.textContent = (index + 1) + " of " + matches.length;
    const rect = hit.getBoundingClientRect();
    const edge = box.getBoundingClientRect();
    const behind = rect.right > edge.left && rect.top < edge.bottom + 36 && rect.bottom > edge.top;
    if (behind || rect.top < 8 || rect.bottom > window.innerHeight - 8) {
      hit.scrollIntoView({block:"center"});
    }
  }
  function find() {
    for (const hit of matches) hit.replaceWith(hit.textContent);
    page.normalize();
    matches = [];
    current = -1;
    count.textContent = "";
    const query = input.value.trim().toLowerCase();
    if (!query) return;
    const walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      if (!box.contains(walker.currentNode)) nodes.push(walker.currentNode);
    }
    for (const node of nodes) {
      const text = node.data.toLowerCase();
      let offset = 0, at = text.indexOf(query);
      if (at < 0) continue;
      const fragment = document.createDocumentFragment();
      while (at >= 0) {
        const hit = document.createElement("mark");
        hit.textContent = node.data.slice(at, at + query.length);
        fragment.append(node.data.slice(offset, at), hit);
        matches.push(hit);
        offset = at + query.length;
        at = text.indexOf(query, offset);
      }
      fragment.append(node.data.slice(offset));
      node.replaceWith(fragment);
    }
    if (matches.length) select(0);
    else count.textContent = "Nothing found";
  }
  input.addEventListener("input", find);
  input.addEventListener("keydown", function (event) {
    if (event.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      input.value = "";
      find();
    } else if (event.key === "Enter" && matches.length) {
      event.preventDefault();
      select((current + 1) % matches.length);
    }
  });
})();
