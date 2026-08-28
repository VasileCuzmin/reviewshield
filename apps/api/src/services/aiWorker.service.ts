// import { aiQueue, prisma } from '../index.js';
// import { GoogleGenerativeAI } from '@google/generative-ai';

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// aiQueue.on('process_review', async (review) => {
//     try {
//         if (!review.comment && (!review.tags || review.tags.length === 0)) return;

//         const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

//         const prompt = `
//       Analizează următorul feedback de la un client de restaurant:
//       Comentariu: "${review.comment || 'N/A'}"
//       Tag-uri selectate: ${review.tags.join(', ')}

//       Returnează EXCLUSIV un JSON valid cu următoarea structură:
//       {
//         "category": "KITCHEN" | "SERVICE" | "AMBIENCE",
//         "subCategory": "string scurt (ex: COLD_FOOD, SLOW_SERVICE)",
//         "actionableInsight": "o recomandare scurtă și concretă de îmbunătățire"
//       }
//     `;

//         const result = await model.generateContent(prompt);
//         const textResponse = result.response.text().replace(/```json|```/g, '').trim();
//         const parsedData = JSON.parse(textResponse);

//         await prisma.reviewAnalytics.create({
//             data: {
//                 reviewId: review.id,
//                 category: parsedData.category,
//                 subCategory: parsedData.subCategory,
//                 actionableInsight: parsedData.actionableInsight
//             }
//         });

//         console.log(`[AI Worker] Analiză completă pentru review-ul ${review.id}`);
//     } catch (error) {
//         console.error(`[AI Worker] Eroare la procesare review ${review.id}:`, error);
//     }
// });