require 'webrick'

server = WEBrick::HTTPServer.new(
  Port: 8080,
  DocumentRoot: '/Users/sachin.bhavsar/Desktop/AI Figma Design System/Claude Test'
)

trap('INT') { server.shutdown }
trap('TERM') { server.shutdown }

server.start
