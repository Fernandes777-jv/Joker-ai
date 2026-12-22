const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const MIME = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.svg':'image/svg+xml'};

const server = http.createServer(async (req, res) => {
  if (req.url === '/api/chat' && req.method === 'POST') {
    if (!process.env.OPENAI_API_KEY) { res.writeHead(503, {'Content-Type':'application/json'}); return res.end(JSON.stringify({error:'O servidor ainda não foi configurado com uma chave de IA.'})); }
    let body = '';
    req.on('data', chunk => { body += chunk; if (body.length > 1_000_000) req.destroy(); });
    req.on('end', async () => {
      try {
        const { messages } = JSON.parse(body || '{}');
        if (!Array.isArray(messages) || messages.length === 0) throw new Error('Mensagem inválida.');
        const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
          method:'POST', headers:{'Authorization':`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},
          body:JSON.stringify({model:process.env.OPENAI_MODEL || 'gpt-4.1-mini', messages, temperature:0.8})
        });
        const data = await upstream.json();
        if (!upstream.ok) throw new Error(data.error?.message || 'A API de IA não respondeu.');
        res.writeHead(200, {'Content-Type':'application/json','Cache-Control':'no-store'});
        res.end(JSON.stringify({text:data.choices?.[0]?.message?.content || 'Não consegui gerar uma resposta.'}));
      } catch (error) { res.writeHead(502, {'Content-Type':'application/json'}); res.end(JSON.stringify({error:error.message || 'Erro ao conversar com a IA.'})); }
    });
    return;
  }
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const full = path.resolve(ROOT, file);
  if (!full.startsWith(ROOT + path.sep) && full !== path.join(ROOT, 'index.html')) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, {'Content-Type':MIME[path.extname(full)] || 'application/octet-stream'}); res.end(data);
  });
});
server.listen(PORT, () => console.log(`JOKER online na porta ${PORT}`));
