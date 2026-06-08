const WebSocket = require('ws');
const PORT = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: PORT });

let bebeSocket = null;
let padreSocket = null;

wss.on('connection', (ws) => {
  
  ws.on('message', (msg, isBinary) => {
    if (!isBinary) {
      // Mensaje de texto: identificación
      const text = msg.toString();
      console.log('Identificación:', text);
      if (text === 'BEBE') {
        bebeSocket = ws;
        ws.send('OK_BEBE');
      } else if (text === 'PADRE') {
        padreSocket = ws;
        ws.send('OK_PADRE');
      }
    } else {
      // Audio binario: reenviar al padre
      if (padreSocket && padreSocket.readyState === WebSocket.OPEN) {
        padreSocket.send(msg, { binary: true });
      }
    }
  });

  ws.on('close', () => {
    if (ws === bebeSocket) { bebeSocket = null; console.log('Bebé desconectado'); }
    if (ws === padreSocket) { padreSocket = null; console.log('Padre desconectado'); }
  });
});

console.log(`Servidor en puerto ${PORT}`);