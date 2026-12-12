// 네트워크 과목의 소단원(1-1, 1-2 …)을 장 단위(1장, 2장 …)로 묶는다.
// data.js는 소단원 형식 그대로 두고, 화면에서만 합친다.
// 문제 기록 키는 원래 소단원 번호(net1a.3 등)를 그대로 쓴다(q.qid). 소단원이 추가·삽입돼도 기록이 어긋나지 않는다.
(function () {
  const TITLES = {
    1: '네트워크 계층과 주소',
    2: 'IP 프로토콜',
    3: '라우팅 프로토콜',
    4: '혼잡 제어',
    5: 'DHCP',
    6: 'IPv6와 IP 확장 기술',
    7: '전송 계층',
    8: 'OSI 상위 계층'
  };
  const cmap = {};
  const s = (window.SUBJECTS || []).find(x => x.id === 'net');
  if (!s) { window.CH_MAP = cmap; return; }
  const groups = [];
  s.chapters.forEach(c => {
    const major = String(c.no).split('-')[0];
    let g = groups.find(x => x.major === major);
    if (!g) {
      g = {major, id: s.id + major, no: major + '장', title: TITLES[major] || c.title, p: [], codes: [], q: [], subs: [], parts: []};
      groups.push(g);
    }
    g.subs.push(c.id);
    g.parts.push({no: c.no, title: c.title, start: g.q.length});
    g.p.push({sec: c.no + ' ' + c.title});
    g.p.push(...c.p);
    if (c.code) g.codes.push('── ' + c.no + ' ' + c.title + ' ──\n' + c.code);
    c.q.forEach((q, i) => {
      g.q.push({...q, qid: c.id + '.' + i, sec: i === 0 ? c.no + ' ' + c.title : undefined});
    });
  });
  s.chapters = groups.map(g => {
    cmap[g.id] = g.subs;
    return {id: g.id, no: g.no, title: g.title, p: g.p, code: g.codes.join('\n\n') || undefined, q: g.q, parts: g.parts};
  });
  window.CH_MAP = cmap;
})();
