const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Tarea-pt1-ZDLG está corriendo correctamente 🚀');
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    project: 'Tarea-pt1-ZDLG',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});