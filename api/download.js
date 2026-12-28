export default async function handler(req, res) {
  const { platform, url } = req.query;
  if (!url) return res.status(400).json({ error: 'Linknya kosong' });

  try {
    if (platform === 'tiktok') {
      const body = new URLSearchParams();
      body.append('url', url);
      body.append('hd', '1');
      const r = await fetch('https://www.tikwm.com/api/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString()
      });
      const json = await r.json();
      if (!json.data) return res.status(404).json({ error: json.msg || 'Video tidak ditemukan' });
      return res.status(200).json(json);
    }

    if (platform === 'instagram') {
      const servers = [
        'https://lime.clxxped.lol/',
        'https://grapefruit.clxxped.lol/',
        'https://melon.clxxped.lol/',
        'https://nuko-c.meowing.de/',
        'https://cobalt.omega.wolfy.love/',
        'https://kitty.tame.gg/'
      ];

      for (const server of servers) {
        try {
          const r = await fetch(server, {
            method: 'POST',
            headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: url, videoQuality: '1080' })
          });
          const json = await r.json();
          let video = json.url;
          if (!video && json.picker && json.picker[0]) video = json.picker[0].url;
          if (video) {
            const fix = video + '#video.mp4';
            return res.status(200).json({
              video: fix, url: fix,
              data: { title: 'Instagram Video', play: fix, hdplay: fix, cover: '' }
            });
          }
        } catch (e) {}
      }
      return res.status(404).json({ error: 'Server IG lagi penuh, coba lagi bentar ya' });
    }

    return res.status(400).json({ error: 'Platform ini belum dipasang API-nya' });
  } catch (e) {
    return res.status(500).json({ error: 'Server lagi error, coba lagi ya' });
  }
}
