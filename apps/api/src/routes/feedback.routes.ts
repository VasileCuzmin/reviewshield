import { Router } from 'express';
import { prisma, io } from '../index.js';

const router = Router();

router.post('/', async (req, res) => {
    try {
        const { restaurantId, tableNumber, rating, tags, comment } = req.body;

        // 1. Salvare în DB
        const review = await prisma.review.create({
            data: {
                restaurantId,
                tableNumber,
                rating,
                tags: tags || [],
                comment,
                status: rating <= 3 ? 'ACTION_REQUIRED' : 'RESOLVED'
            }
        });

        // 2. Ramificare pe bază de Rating
        if (rating <= 3) {
            // Emitere alertă în timp real doar către camera restaurantului respectiv
            io.to(`restaurant_${restaurantId}`).emit('new_alert', {
                id: review.id,
                tableNumber: review.tableNumber,
                rating: review.rating,
                tags: review.tags,
                comment: review.comment,
                createdAt: review.createdAt
            });

            // Trimitem evenimentul către worker-ul AI asincron (fără 'await' pentru a nu bloca răspunsul)
            // aiQueue.emit('process_review', review);

            return res.status(200).json({
                action: 'INTERNAL_RECOVERY',
                message: 'Un manager a fost notificat și vine la masă.',
                reviewId: review.id
            });
        }

        // 3. Pentru 4-5 stele, trimitem link-ul de Google Maps
        const restaurant = await prisma.restaurant.findUnique({
            where: { id: restaurantId }
        });

        return res.status(200).json({
            action: 'GOOGLE_REDIRECT',
            googleUrl: restaurant?.googleMapsUrl
        });

    } catch (error) {
        console.error('Eroare la salvarea feedback-ului:', error);
        return res.status(500).json({ error: 'Eroare internă de server.' });
    }
});

export default router;