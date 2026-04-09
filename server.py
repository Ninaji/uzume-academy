#!/usr/bin/env python3
"""Rei — Backend: Servidor HTTP simples para o Uzume Academy dating sim."""
import http.server
import socketserver
import os

PORT = 7778
DIR  = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=DIR, **kw)
    def log_message(self, fmt, *args):
        print(f"[uzume-academy] {self.address_string()} {fmt % args}")

with socketserver.TCPServer(("0.0.0.0", PORT), Handler) as httpd:
    print(f"✨ Uzume Academy rodando em http://0.0.0.0:{PORT}")
    httpd.serve_forever()
