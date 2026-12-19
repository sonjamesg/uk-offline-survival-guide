#!/usr/bin/env python3
"""Write simple PNG icons without third-party image libraries."""

import struct
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "icons"
OUT.mkdir(parents=True, exist_ok=True)


def chunk(tag: bytes, data: bytes) -> bytes:
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)


def write_png(path: Path, size: int) -> None:
    rows = []
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            # Dark field with brass border and a simple chevron mark.
            border = x < size * 0.08 or y < size * 0.08 or x >= size * 0.92 or y >= size * 0.92
            cx, cy = size / 2, size / 2
            # triangle
            top = size * 0.22
            bot = size * 0.70
            half = (y - top) / max(bot - top, 1) * size * 0.28
            in_tri = top <= y <= bot and abs(x - cx) <= half and abs(x - cx) >= half - size * 0.045
            stem = abs(x - cx) < size * 0.025 and size * 0.40 < y < size * 0.58
            dot = (x - cx) ** 2 + (y - size * 0.66) ** 2 < (size * 0.03) ** 2
            if border or in_tri or stem or dot:
                row.extend((215, 177, 90, 255))
            else:
                row.extend((16, 20, 15, 255))
        rows.append(bytes(row))
    raw = b"".join(rows)
    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    path.write_bytes(png)


write_png(OUT / "icon-192.png", 192)
write_png(OUT / "icon-512.png", 512)
print("wrote icons")
