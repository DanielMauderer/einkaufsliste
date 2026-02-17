/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import express from 'express';
import * as path from 'path';
import { ApiService } from './services';
import { AddItemDto } from '@org/dto';

const app = express();
const apiService = new ApiService();

// Parse JSON request bodies
app.use(express.json());

app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/items', async (req, res) => {
  console.log('GET /items');
  const response = await apiService.items();
  res.send(response);
});

app.post('/items', async (req, res) => {
  console.log('POST /items', req.body);
  const response = await apiService.addItem(req.body as AddItemDto);
  res.send(response);
});

app.put('/items/:id', async (req, res) => {
  console.log('PUT /items/:id', req.params.id, req.body);
  const response = await apiService.updateItem(req.params.id, req.body);
  res.send(response);
});

app.delete('/items/:id', async (req, res) => {
  console.log('DELETE /items/:id', req.params.id);
  const response = await apiService.deleteItem(req.params.id);
  res.send(response);
});

const port = process.env.PORT || 3333;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
});
server.on('error', console.error);
