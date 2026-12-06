/* Vaulted Shelf Studios — page behavior only.
   No Supabase, no vault registry, no claim flow.
   TODO: Replace remaining "#" Apple Music URLs in releases.json.
   TODO: Replace STUDIO_PLAYLIST_ID with the real YouTube playlist ID. */
(function () {
  "use strict";

  var STUDIO_PLAYLIST_ID = "PL_PLACEHOLDER";

  function $(sel, root) { return (root || document).querySelector(sel); }

  var menu = $(".vnav-menu");
  var drawer = $("#vnav-drawer");
  if (menu && drawer) {
    menu.addEventListener("click", function () {
      var open = drawer.hidden;
      drawer.hidden = !open;
      menu.setAttribute("aria-expanded", String(open));
    });
    drawer.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        drawer.hidden = true;
        menu.setAttribute("aria-expanded", "false");
      }
    });
  }

  var frame = $("#studio-playlist");
  if (frame) {
    frame.src = "https://www.youtube-nocookie.com/embed/videoseries?list=" +
      encodeURIComponent(STUDIO_PLAYLIST_ID) + "&autoplay=0";
  }

  function safeHref(url) {
    var href = String(url == null ? "" : url).trim();
    if (href === "#") return "#";
    if (/^https:\/\//i.test(href)) return href;
    return "#";
  }

  function safeCover(src) {
    var path = String(src == null ? "" : src).trim();
    if (!path || path.indexOf("://") !== -1 || path.indexOf("..") !== -1) return "";
    return path;
  }

  function listenLink(label, url) {
    var a = document.createElement("a");
    a.className = "btn btn-ghost";
    a.textContent = label;
    var href = safeHref(url);
    a.href = href;
    if (href !== "#") {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  var list = $("#studio-releases");
  if (!list) return;

  fetch("releases.json", { credentials: "same-origin" }).then(function (res) {
    if (!res.ok) throw new Error("releases");
    return res.json();
  }).then(function (data) {
    var releases = data && data.releases;
    list.replaceChildren();
    if (!releases || !releases.length) {
      var empty = document.createElement("p");
      empty.className = "studio-empty";
      empty.textContent = "Releases will be listed here.";
      list.appendChild(empty);
      return;
    }
    releases.forEach(function (release) {
      var card = document.createElement("article");
      card.className = "studio-release";

      var titleText = release.title || "Untitled release";
      var artistText = release.artist || "Vaulted Shelf Studios";
      var coverSrc = safeCover(release.cover);
      if (coverSrc) {
        var cover = document.createElement("img");
        cover.className = "studio-cover";
        cover.src = coverSrc;
        cover.width = 800;
        cover.height = 800;
        cover.alt = titleText + " cover, " + artistText;
        cover.loading = "lazy";
        cover.decoding = "async";
        card.appendChild(cover);
      }

      var body = document.createElement("div");
      body.className = "studio-release-body";

      var kicker = document.createElement("p");
      kicker.className = "kicker";
      kicker.textContent = "Music";

      var title = document.createElement("h3");
      title.textContent = titleText;

      var artist = document.createElement("p");
      artist.className = "studio-artist";
      artist.textContent = artistText;

      body.appendChild(kicker);
      body.appendChild(title);
      body.appendChild(artist);

      if (release.note) {
        var note = document.createElement("p");
        note.className = "studio-note";
        note.textContent = release.note;
        body.appendChild(note);
      }

      var actions = document.createElement("div");
      actions.className = "studio-release-actions";
      actions.appendChild(listenLink("Listen on Spotify", release.spotify));
      actions.appendChild(listenLink("Apple Music", release.appleMusic));
      body.appendChild(actions);
      card.appendChild(body);
      list.appendChild(card);
    });
  }).catch(function () {
    list.replaceChildren();
    var err = document.createElement("p");
    err.className = "studio-empty";
    err.textContent = "Releases could not be loaded.";
    list.appendChild(err);
  });
})();
