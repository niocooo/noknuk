#!/usr/bin/env python3
"""Perbarui snapshot video publik dari Atom YouTube; tidak memerlukan API key."""
import json, re, subprocess, sys
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

CHANNEL = 'UCIvlyb5bW3V3SwGXhDeq6OA'
URL = f'https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL}'
ROOT = Path(__file__).resolve().parent
NS = {'a': 'http://www.w3.org/2005/Atom', 'yt': 'http://www.youtube.com/xml/schemas/2015'}

def main():
    try:
        data = subprocess.run(['curl', '--fail', '--silent', '--show-error', '--location', '--max-time', '20', URL], check=True, capture_output=True).stdout
        feed = ET.fromstring(data)
        videos = []
        for entry in feed.findall('a:entry', NS):
            if entry.findtext('yt:channelId', namespaces=NS) != CHANNEL:
                raise ValueError('Channel ID pada video tidak sesuai; snapshot tidak diubah.')
            video_id = entry.findtext('yt:videoId', namespaces=NS) or ''
            if not re.fullmatch(r'[A-Za-z0-9_-]{11}', video_id):
                raise ValueError('ID video tidak valid; snapshot tidak diubah.')
            videos.append({'id': video_id, 'title': entry.findtext('a:title', default='', namespaces=NS), 'published': entry.findtext('a:published', default='', namespaces=NS)})
        videos.sort(key=lambda video: video['published'], reverse=True)
        result = {'channelId': CHANNEL, 'updatedAt': datetime.now(timezone.utc).isoformat(), 'videos': videos[:3]}
        path = ROOT / 'src__tkj__youtube-videos.json'
        path.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f'Snapshot diperbarui: {len(result["videos"])} video dari {CHANNEL}.')
    except (subprocess.SubprocessError, OSError, ValueError, ET.ParseError) as error:
        print(f'Gagal memperbarui feed; snapshot lama dipertahankan: {error}', file=sys.stderr)
        return 1
    return 0

if __name__ == '__main__':
    sys.exit(main())
