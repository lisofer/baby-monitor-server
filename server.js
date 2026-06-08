const WebSocket = require('ws');
const PORT = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: PORT });

let bebeSocket = null;
let padreSocket = null;

wss.on('connection', (ws) => {
  ws.on('message', (msg) => {
    // Si es texto, es un mensaje de control (quién es quién)
    if (typeof msg === 'string' || msg instanceof Buffer && msg[0] !== 0) {
      const text = msg.toString();
      if (text === 'BEBE') {
        bebeSocket = ws;
        console.log('Bebé conectado');
      } else if (text === 'PADRE') {
        padreSocket = ws;
        console.log('Padre conectado');
      }
    } else {
      // Es audio binario — lo reenvía al padre
      if (padreSocket && padreSocket.readyState === WebSocket.OPEN) {
        padreSocket.send(msg);
      }
    }
  });

  ws.on('close', () => {
    if (ws === bebeSocket) { bebeSocket = null; console.log('Bebé desconectado'); }
    if (ws === padreSocket) { padreSocket = null; console.log('Padre desconectado'); }
  });
});

console.log(`Servidor corriendo en puerto ${PORT}`);