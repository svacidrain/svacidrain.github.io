"""Serve a site folder at / and a test harness folder at /__t/ on one origin.
POST /__t/report appends the request body as one line to the report file."""
import http.server, sys

SITE, HARNESS, PORT, REPORT = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]

class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        if path.startswith('/__t/'):
            self.directory = HARNESS
            path = path[4:]
        else:
            self.directory = SITE
        return super().translate_path(path)

    def do_POST(self):
        body = self.rfile.read(int(self.headers.get('Content-Length', 0)))
        with open(REPORT, 'ab') as out:
            out.write(body.replace(b'\n', b' ') + b'\n')
        self.send_response(204)
        self.end_headers()

    def log_message(self, fmt, *args):
        sys.stderr.write("%s %s\n" % (self.command, fmt % args))

http.server.ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
