#!/usr/bin/env python3
"""Serve the original portfolio sources and Vite public assets without Node.js."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser

ROOT = Path(__file__).resolve().parent


class PortfolioHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        if path == "/portfolio" or path.startswith("/portfolio/"):
            path = path[len("/portfolio"):] or "/"
        source = Path(super().translate_path(path))
        relative = source.relative_to(ROOT)
        if any(part.startswith(".") for part in relative.parts):
            return str(ROOT / "__unavailable__")
        if not source.exists():
            asset = ROOT / "public" / relative
            if asset.exists():
                return str(asset)
        return str(source)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=4173)
    parser.add_argument("--open", action="store_true")
    args = parser.parse_args()
    handler = partial(PortfolioHandler, directory=str(ROOT))
    try:
        server = ThreadingHTTPServer(("127.0.0.1", args.port), handler)
    except OSError as error:
        parser.exit(1, f"Не удалось запустить сервер на порту {args.port}: {error}\n")
    url = f"http://localhost:{args.port}/"
    print(f"Портфолио: {url}\nДля остановки нажмите Ctrl+C.", flush=True)
    if args.open:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
