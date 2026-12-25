// Ana site ve yönetim panelinin ortak başlangıç verileri.
window.GAMEZONE_DEFAULT_GAMES = [
  {id:1,name:'GTA V',genre:'Açık Dünya / Aksiyon',platform:'PC, PlayStation, Xbox',year:2013,description:'Los Santos sokaklarında geçen geniş bir açık dünya ve aksiyon macerası.', image: "images/gta5.jpg"},
  {id:2,name:'Valorant',genre:'FPS / Taktiksel',platform:'PC',year:2020,description:'Takım oyunu, strateji ve özel yetenekleri bir araya getiren rekabetçi FPS.',image: "images/valo.jpg"},
  {id:3,name:'Forza Horizon 5',genre:'Yarış',platform:'PC, Xbox',year:2021,description:'Meksika manzaralarında özgürce yarışabileceğin açık dünya yarış oyunu.',image: "images/forza5.jpg"},
  {id:4,name:'Red Dead Redemption 2',genre:'Aksiyon / Macera',platform:'PC, PlayStation, Xbox',year:2018,description:'Vahşi Batı atmosferinde geçen, hikâyesiyle öne çıkan açık dünya macerası.',image: "images/rdr.jpg"},
  {id:5,name:'Cyberpunk 2077',genre:'RPG / Açık Dünya',platform:'PC, PlayStation, Xbox',year:2020,description:'Geleceğin Night City şehrinde geçen, seçimlere dayalı bir rol yapma oyunu.',image: "images/cp.jpg"},
  {id:6,name:'The Witcher 3',genre:'RPG / Macera',platform:'PC, PlayStation, Xbox, Switch',year:2015,description:'Canavar avcısı Geralt ile büyük bir fantastik dünyada maceraya atıl.',image: "images/witcher.jpg"},
  {id:7,name:'God of War',genre:'Aksiyon / Macera',platform:'PC, PlayStation',year:2018,description:'Kratos ve Atreus ile İskandinav mitolojisinde duygusal ve destansı bir yolculuk.',image: "images/gow.jpg"},
  {id:8,name:'Elden Ring',genre:'Aksiyon RPG',platform:'PC, PlayStation, Xbox',year:2022,description:'Keşif, zorlu mücadeleler ve gizemlerle dolu geniş bir fantastik dünya.',image: "images/er.jpg"},
  {id:9,name:'Minecraft',genre:'Sandbox / Hayatta Kalma',platform:'PC, Konsol, Mobil',year:2011,description:'Bloklardan oluşan dünyada inşa et, keşfet ve kendi maceranı oluştur.',image: "images/mc.jpg"},
  {id:10,name:'Resident Evil 4',genre:'Korku / Aksiyon',platform:'PC, PlayStation, Xbox',year:2023,description:'Gerilim ve aksiyonun buluştuğu, yeniden tasarlanmış bir hayatta kalma korku deneyimi.',image: "images/re.jpg"},
  {id:11,name:'Marvel’s Spider-Man Remastered',genre:'Aksiyon / Açık Dünya',platform:'PC, PlayStation',year:2022,description:'Spider-Man olarak New York üzerinde ağ atarak şehri koru.',image: "images/sp.jpg"},
  {id:12,name:'Black Myth: Wukong',genre:'Aksiyon RPG',platform:'PC, PlayStation, Xbox',year:2024,description:'Çin mitolojisinden ilham alan fantastik bir aksiyon RPG macerası.',image: "images/wu.jpg"},
];
window.GAMEZONE_STORAGE_KEY = 'gamezone_games_v1';
window.getGamezoneGames = function () {
  try {
    const saved = localStorage.getItem(window.GAMEZONE_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    localStorage.setItem(window.GAMEZONE_STORAGE_KEY, JSON.stringify(window.GAMEZONE_DEFAULT_GAMES));
  } catch (error) { console.warn('Oyun verileri okunamadı:', error); }
  return [...window.GAMEZONE_DEFAULT_GAMES];
};
window.saveGamezoneGames = function (games) {
  localStorage.setItem(window.GAMEZONE_STORAGE_KEY, JSON.stringify(games));
};
