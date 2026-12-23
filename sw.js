// Offline support: the app shell is cached on first visit; afterwards the game
// works without a network. Each build has its own cache name, so an update
// replaces the old files on the next visit.
const CACHE = "melyjarok-f2509279a5";

self.addEventListener("install", (e) => {
  // cache: "reload" skips the browser's HTTP cache, so a file replaced under the same name is fetched fresh
  const files = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", ...["./assets/index-CaaDTzEK.css","./assets/index-Xmwcu-qk.js","./models/anims.glb","./models/anims1.glb","./models/gear/balta.glb","./models/gear/csontij.glb","./models/gear/dobokes.glb","./models/gear/hosszu_ij.glb","./models/gear/kalapacs.glb","./models/gear/kes.glb","./models/gear/ketkezes_kard.glb","./models/gear/kurt.glb","./models/gear/landzsa.glb","./models/gear/merito_kanal.glb","./models/gear/nyil.glb","./models/gear/pajzs.glb","./models/gear/parittya.glb","./models/gear/rovid_ij.glb","./models/gear/szablya_a.glb","./models/gear/szablya_b.glb","./models/gear/tegez.glb","./models/gear/tor_a.glb","./models/gear/tor_b.glb","./models/hd/arnyijasz_v3.glb","./models/hd/banyasz_1.glb","./models/hd/banyasz_2.glb","./models/hd/banyasz_3.glb","./models/hd/bogar_v2.glb","./models/hd/dorgan_v5.glb","./models/hd/fonoanya_v3.glb","./models/hd/hamusziv_v2.glb","./models/hd/hrolf_v4.glb","./models/hd/ilvara_v4.glb","./models/hd/kobold_v3.glb","./models/hd/koboru_leso_v2.glb","./models/hd/kodkiralyno_v2.glb","./models/hd/melyfarkas_v2.glb","./models/hd/mira_v4.glb","./models/hd/patkany_v2.glb","./models/hd/runako_or_v3.glb","./models/hd/sporaszivo_v2.glb","./models/hd/tobbin_v4.glb","./models/hd/veyra_v4.glb","./models/kill/Kill_Dorgan_A.json","./models/kill/Kill_Dorgan_A_hero.glb","./models/kill/Kill_Dorgan_A_victim.glb","./models/kill/Kill_Hrolf_A.json","./models/kill/Kill_Hrolf_A_hero.glb","./models/kill/Kill_Hrolf_A_victim.glb","./models/kill/Kill_Mira_A.json","./models/kill/Kill_Mira_A_arrow.json","./models/kill/Kill_Mira_A_hero.glb","./models/kill/Kill_Mira_A_victim.glb","./models/kill/Kill_Tobbin_A.json","./models/kill/Kill_Tobbin_A_hero.glb","./models/kill/Kill_Tobbin_A_victim.glb","./models/kill/Kill_Veyra_A.json","./models/kill/Kill_Veyra_A_hero.glb","./models/kill/Kill_Veyra_A_victim.glb","./models/props/ajto_hd.glb","./models/props/banyasz_1.glb","./models/props/banyasz_2.glb","./models/props/banyasz_3.glb","./models/props/banyaszlampas.glb","./models/props/cseppko.glb","./models/props/csontvaz.glb","./models/props/fa_tartokeret.glb","./models/props/falada.glb","./models/props/fali_faklya.glb","./models/props/feher_gyokerek.glb","./models/props/fuggo_parazstarto.glb","./models/props/fujtato.glb","./models/props/gyertyas_oltar.glb","./models/props/gyertyatarto.glb","./models/props/gyogyforras.glb","./models/props/harsanyi_csille.glb","./models/props/hullamzo_ezusttukor.glb","./models/props/kar.glb","./models/props/kemence.glb","./models/props/ketrec.glb","./models/props/konyvespolc.glb","./models/props/konyvespolc_konnyu.glb","./models/props/kotelhid.glb","./models/props/kove_dermedt_alakok.glb","./models/props/kristalycsoport.glb","./models/props/kut.glb","./models/props/lada_arany.glb","./models/props/lada_halom.glb","./models/props/lada_sima.glb","./models/props/loporos_hordo.glb","./models/props/mergezo_gombak.glb","./models/props/olajos_hordo.glb","./models/props/ontveny_allvany.glb","./models/props/oszlop.glb","./models/props/pokhalos_kooszlop.glb","./models/props/pokpetek_csontok.glb","./models/props/racsos_kapu.glb","./models/props/repedezett_marvanyoszlopok.glb","./models/props/romos_runakapu.glb","./models/props/selyemgubok.glb","./models/props/szarkofag.glb","./models/props/szerszam_allvany.glb","./models/props/szoboror.glb","./models/props/szokokut.glb","./models/props/tarna_csille.glb","./models/props/tormelek_a.glb","./models/props/tormelek_b.glb","./models/props/torott_ezustlanc.glb","./models/props/torott_letra_allvanyzat.glb","./models/props/torott_oszlop.glb","./models/props/torott_szobor.glb","./models/props/tukorszilankok.glb","./models/props/ullo.glb","./models/rooms/elso_kovacs.glb","./models/rooms/elso_kovacs_ao.webp","./models/rooms/kit/b01_fountain_hall.glb","./models/rooms/kit/b01_fountain_hall.json","./models/rooms/kit/b01_fountain_hall_ao.webp","./models/rooms/kit/b02_chasm_bridge.glb","./models/rooms/kit/b02_chasm_bridge.json","./models/rooms/kit/b02_chasm_bridge_ao.webp","./models/rooms/kit/b04_library.glb","./models/rooms/kit/b04_library.json","./models/rooms/kit/b04_library_ao.webp","./models/rooms/kit/b05_grated_vault.glb","./models/rooms/kit/b05_grated_vault.json","./models/rooms/kit/b05_grated_vault_ao.webp","./models/rooms/kit/b06_mine_rails.glb","./models/rooms/kit/b06_mine_rails.json","./models/rooms/kit/b06_mine_rails_ao.webp","./models/rooms/kit/b07_spore_grotto.glb","./models/rooms/kit/b07_spore_grotto.json","./models/rooms/kit/b07_spore_grotto_ao.webp","./models/rooms/kit/b08_pillar_cathedral.glb","./models/rooms/kit/b08_pillar_cathedral.json","./models/rooms/kit/b08_pillar_cathedral_ao.webp","./models/rooms/kit/b09_collapsed_gallery.glb","./models/rooms/kit/b09_collapsed_gallery.json","./models/rooms/kit/b09_collapsed_gallery_ao.webp","./models/rooms/kit/b10_well_shrine.glb","./models/rooms/kit/b10_well_shrine.json","./models/rooms/kit/b10_well_shrine_ao.webp","./models/rooms/kit/b11_old_smithy.glb","./models/rooms/kit/b11_old_smithy.json","./models/rooms/kit/b11_old_smithy_ao.webp","./models/rooms/kit/b12_narrow_maze.glb","./models/rooms/kit/b12_narrow_maze.json","./models/rooms/kit/b12_narrow_maze_ao.webp","./models/rooms/kit/b13_rope_chasm.glb","./models/rooms/kit/b13_rope_chasm.json","./models/rooms/kit/b13_rope_chasm_ao.webp","./models/rooms/kit/b14_prison.glb","./models/rooms/kit/b14_prison.json","./models/rooms/kit/b14_prison_ao.webp","./models/rooms/kit/b15_scriptorium.glb","./models/rooms/kit/b15_scriptorium.json","./models/rooms/kit/b15_scriptorium_ao.webp","./models/rooms/kit/b16_stream_cave.glb","./models/rooms/kit/b16_stream_cave.json","./models/rooms/kit/b16_stream_cave_ao.webp","./models/rooms/kit/b17_crystal_cavern.glb","./models/rooms/kit/b17_crystal_cavern.json","./models/rooms/kit/b17_crystal_cavern_ao.webp","./models/rooms/kit/b18_well_court.glb","./models/rooms/kit/b18_well_court.json","./models/rooms/kit/b18_well_court_ao.webp","./models/rooms/kit/b_start.glb","./models/rooms/kit/b_start.json","./models/rooms/kit/b_start_ao.webp","./models/rooms/kit/bx_collapsed_shaft.glb","./models/rooms/kit/bx_collapsed_shaft.json","./models/rooms/kit/bx_collapsed_shaft_ao.webp","./models/rooms/kit/bx_collapsed_shaft_light.webp","./models/rooms/kit/bx_forge.glb","./models/rooms/kit/bx_forge.json","./models/rooms/kit/bx_forge_ao.webp","./models/rooms/kit/bx_forge_light.webp","./models/rooms/kit/bx_mist_mirror.glb","./models/rooms/kit/bx_mist_mirror.json","./models/rooms/kit/bx_mist_mirror_ao.webp","./models/rooms/kit/bx_mist_mirror_light.webp","./models/rooms/kit/props/p2_kohotorony.glb","./models/rooms/kit/props/p2_kohotorony_ao.webp","./models/rooms/kit/props/p2_kohotorony_light.webp","./models/rooms/kit/props/p2_nagykoho.glb","./models/rooms/kit/props/p2_salakkupac.glb","./models/rooms/kit/props/p2_tegely.glb","./models/rooms/kit/props/p2_vasoszlop.glb","./models/rooms/kit/props/p3_csorlo.glb","./models/rooms/kit/props/p3_ercrakas.glb","./models/rooms/kit/props/p3_kokapu.glb","./models/rooms/kit/props/p3_sziklaoszlop.glb","./models/rooms/p1_elso_kovacs.glb","./models/rooms/p1_falcsonk.glb","./models/rooms/p1_tuztarto.glb","./portraits/hero_dorgan.webp","./portraits/hero_hrolf.webp","./portraits/hero_ilvara.webp","./portraits/hero_mira.webp","./portraits/hero_tobbin.webp","./portraits/hero_veyra.webp","./story/k0-s.webp","./story/k0.webm","./story/k0.webp","./story/k1-s.webp","./story/k1.webm","./story/k1.webp","./story/k2-s.webp","./story/k2.webm","./story/k2.webp","./story/k3-s.webp","./story/k3.webm","./story/k3.webp","./story/k4-s.webp","./story/k4.webm","./story/k4.webp","./textures/koho_fal.webp","./textures/koho_fal_n.webp","./textures/koho_padlo.webp","./textures/koho_padlo_n.webp","./textures/p1_fal.webp","./textures/p1_fal_n.webp","./textures/p1_folt_kopas.webp","./textures/p1_folt_korom.webp","./textures/p1_folt_repedes_1.webp","./textures/p1_folt_repedes_2.webp","./textures/p1_folt_repedes_3.webp","./textures/p1_folt_repedes_4.webp","./textures/p1_folt_szemcse.webp","./textures/p1_folt_tormelek.webp","./textures/p1_friz.webp","./textures/p1_friz_n.webp","./textures/p1_ko.webp","./textures/p1_ko_n.webp","./textures/p1_lava.webp","./textures/p1_n_borostyan.webp","./textures/p1_n_fu.webp","./textures/p1_n_gomba.webp","./textures/p1_n_gyoker.webp","./textures/p1_n_moha.webp","./textures/p1_n_pafrany.webp","./textures/p1_n_szaraz.webp","./textures/p1_n_virag.webp","./textures/p1_padlo.webp","./textures/p1_padlo_n.webp","./textures/p1_ullo_mozaik.webp","./textures/p1_zaszlo_fekete.webp","./textures/p1_zaszlo_kek.webp","./textures/p1_zaszlo_voros.webp","./textures/p2_fal.webp","./textures/p2_fal_n.webp","./textures/p2_folt_femtocsa.webp","./textures/p2_folt_fogo.webp","./textures/p2_folt_hamu.webp","./textures/p2_folt_izzo_repedes.webp","./textures/p2_folt_kalapacsfej.webp","./textures/p2_folt_korom.webp","./textures/p2_folt_labnyom.webp","./textures/p2_folt_salak_1.webp","./textures/p2_folt_salak_2.webp","./textures/p2_folt_szogek.webp","./textures/p2_friz.webp","./textures/p2_friz_n.webp","./textures/p2_kereg.webp","./textures/p2_kereg_glow.webp","./textures/p2_koho_padlo.webp","./textures/p2_koho_padlo_glow.webp","./textures/p2_lanc_1.webp","./textures/p2_lanc_2.webp","./textures/p2_lanc_3.webp","./textures/p2_lanc_4.webp","./textures/p2_lava.webp","./textures/p2_lava_n.webp","./textures/p2_padlo.webp","./textures/p2_padlo_lt.webp","./textures/p2_padlo_lt_n.webp","./textures/p2_padlo_n.webp","./textures/p2_rovas_1.webp","./textures/p2_rovas_2.webp","./textures/p2_rovas_3.webp","./textures/p2_vas_szegecs.webp","./textures/p2_vas_szegecs_n.webp","./textures/p2_zaszlo_1.webp","./textures/p2_zaszlo_2.webp","./textures/p3_fal.webp","./textures/p3_fal_n.webp","./textures/p3_folt_arany.webp","./textures/p3_folt_forgacs.webp","./textures/p3_folt_kavics.webp","./textures/p3_folt_nyomvonal.webp","./textures/p3_folt_rez.webp","./textures/p3_folt_selyem.webp","./textures/p3_folt_sin.webp","./textures/p3_folt_sisak.webp","./textures/p3_folt_tocsa.webp","./textures/p3_folt_ver.webp","./textures/p3_friz.webp","./textures/p3_friz_n.webp","./textures/p3_gerenda.webp","./textures/p3_gerenda_n.webp","./textures/p3_h_cseppko.webp","./textures/p3_h_gomba.webp","./textures/p3_h_gyoker.webp","./textures/p3_h_kristaly.webp","./textures/p3_h_lepel.webp","./textures/p3_h_peteszak.webp","./textures/p3_h_sarokhalo.webp","./textures/p3_h_szalak.webp","./textures/p3_padlo.webp","./textures/p3_padlo_n.webp","./textures/tarna_fal.webp","./textures/tarna_fal_n.webp","./textures/tarna_padlo.webp","./textures/tarna_padlo_n.webp","./textures/tukor_fal.webp","./textures/tukor_fal_n.webp","./textures/tukor_padlo.webp","./textures/tukor_padlo_n.webp"]];
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(files.map((f) => new Request(f, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Pages: network first (to pick up updates), cache when offline. Assets: cache first (hashed names).
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          caches.open(CACHE).then((c) => c.put("./index.html", res.clone()));
          return res;
        })
        .catch(() => caches.match("./index.html", { ignoreVary: true })),
    );
    return;
  }
  // Video asks for byte ranges (Safari insists on a 206 answer): serve the slice from the cached file.
  const range = req.headers.get("range");
  if (range) {
    e.respondWith(
      caches.match(req.url, { ignoreVary: true, ignoreSearch: true }).then(async (hit) => {
        if (!hit) return fetch(req);
        const buf = await hit.arrayBuffer();
        const m = /bytes=(\d*)-(\d*)/.exec(range);
        const start = m && m[1] ? Number(m[1]) : 0;
        const end = m && m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
        return new Response(buf.slice(start, end + 1), {
          status: 206,
          headers: {
            "Content-Type": hit.headers.get("Content-Type") || "application/octet-stream",
            "Content-Range": `bytes ${start}-${end}/${buf.byteLength}`,
            "Content-Length": String(end - start + 1),
            "Accept-Ranges": "bytes",
          },
        });
      }),
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreVary: true, ignoreSearch: true }).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.status === 200) caches.open(CACHE).then((c) => c.put(req, res.clone()));
          return res;
        }),
    ),
  );
});
