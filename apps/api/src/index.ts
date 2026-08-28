import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { EventEmitter } from 'events';

export const prisma = new PrismaClient();
// export const aiQueue = new EventEmitter(); // Event Emitter in-memory pentru task-uri AI asincrone

const app = express();
const httpServer = createServer(app);

// Socket.io cu CORS activat
export const io = new Server(httpServer, {
    cors: { origin: '*', methods: ['GET', 'POST'] }
});

app.use(cors());
app.use(express.json());

// Gestiune canale Socket.io per restaurant
io.on('connection', (socket) => {
    socket.on('join_restaurant', (restaurantId: string) => {
        socket.join(`restaurant_${restaurantId}`);
        console.log(`Socket ${socket.id} joined room: restaurant_${restaurantId}`);
    });

    socket.on('leave_restaurant', (restaurantId: string) => {
        socket.leave(`restaurant_${restaurantId}`);
    });
});

// Import și mapare rute
import feedbackRoutes from './routes/feedback.routes.js';
import './services/aiWorker.service.js'; // Initalizare worker fundal

app.use('/api/feedback', feedbackRoutes);

const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
    console.log(`🚀 ReviewShield API running on http://localhost:${PORT}`);
});