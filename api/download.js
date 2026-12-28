export default async function handler(req, res) {
  const { platform, url } = req.query;

  if (!url) {
    return res.status(400).json({ error: 'Linknya kosong' });
  }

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

      if (!json.data) {
        return res.status(404).json({ error: json.msg || 'Video tidak ditemukan' });
      }

      return res.status(200).json(json);
    }

    return res.status(400).json({ error: 'Platform ini belum dipasang API-nya' });
  } catch (e) {
    return res.status(500).json({ error: 'Server lagi error, coba lagi ya' });
  }
}
