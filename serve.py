import os
import http.server
import socketserver

DIRECTORY = "/Users/sachin.bhavsar/Desktop/AI Figma Design System/Claude Test"
PORT = 8080

os.chdir(DIRECTORY)

handler = http.server.SimpleHTTPRequestHandler
with socketserver.TCPServer(("", PORT), handler) as httpd:
    httpd.serve_forever()
