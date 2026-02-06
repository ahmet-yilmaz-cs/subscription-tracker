import { Router } from 'express';
import authorize from '../middlewares/auth.middleware.js'
import {
  createSubscription,
  getUserSubscriptions,
} from '../controllers/subscription.controller.js'

const subscriptionRouter = Router();

/**
 * @swagger
 * /api/v1/subscriptions:
 *   get:
 *     summary: Tüm abonelikleri listele
 *     tags: [Subscriptions]
 *     responses:
 *       200:
 *         description: Abonelik listesi
 */
subscriptionRouter.get('/', (req, res) => res.send({ title: 'GET all subscriptions' }));

/**
 * @swagger
 * /api/v1/subscriptions/{id}:
 *   get:
 *     summary: Abonelik detayını getir
 *     tags: [Subscriptions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Abonelik ID
 *     responses:
 *       200:
 *         description: Abonelik detayı
 *       404:
 *         description: Abonelik bulunamadı
 */
subscriptionRouter.get('/:id', (req, res) => res.send({ title: 'GET subscription details' }));

/**
 * @swagger
 * /api/v1/subscriptions:
 *   post:
 *     summary: Yeni abonelik oluştur
 *     tags: [Subscriptions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - category
 *               - startDate
 *               - paymentMethod
 *             properties:
 *               name:
 *                 type: string
 *                 example: Netflix Premium
 *               price:
 *                 type: number
 *                 example: 15.99
 *               currency:
 *                 type: string
 *                 enum: [USD, EUR, GBP]
 *                 example: USD
 *               frequency:
 *                 type: string
 *                 enum: [daily, weekly, monthly, yearly]
 *                 example: monthly
 *               category:
 *                 type: string
 *                 enum: [sports, news, entertainment, lifestyle, technology, finance, politics, other]
 *                 example: entertainment
 *               startDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-01-28"
 *               paymentMethod:
 *                 type: string
 *                 example: Credit Card
 *     responses:
 *       201:
 *         description: Abonelik oluşturuldu
 *       401:
 *         description: Yetkilendirme gerekli
 */
subscriptionRouter.post('/', authorize, createSubscription);

/**
 * @swagger
 * /api/v1/subscriptions/{id}:
 *   put:
 *     summary: Aboneliği güncelle
 *     tags: [Subscriptions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Abonelik güncellendi
 */
subscriptionRouter.put('/:id', (req, res) => res.send({ title: 'UPDATE subscription' }));

/**
 * @swagger
 * /api/v1/subscriptions/{id}:
 *   delete:
 *     summary: Aboneliği sil
 *     tags: [Subscriptions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Abonelik silindi
 */
subscriptionRouter.delete('/:id', (req, res) => res.send({ title: 'DELETE subscription' }));

/**
 * @swagger
 * /api/v1/subscriptions/user/{id}:
 *   get:
 *     summary: Kullanıcının aboneliklerini getir
 *     tags: [Subscriptions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Kullanıcı ID
 *     responses:
 *       200:
 *         description: Kullanıcının abonelikleri
 *       401:
 *         description: Yetkilendirme gerekli
 */
subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions);

/**
 * @swagger
 * /api/v1/subscriptions/{id}/cancel:
 *   put:
 *     summary: Aboneliği iptal et
 *     tags: [Subscriptions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Abonelik iptal edildi
 */
subscriptionRouter.put('/:id/cancel', (req, res) => res.send({ title: 'CANCEL subscription' }));

/**
 * @swagger
 * /api/v1/subscriptions/upcoming-renewals:
 *   get:
 *     summary: Yaklaşan yenilemeleri listele
 *     tags: [Subscriptions]
 *     responses:
 *       200:
 *         description: Yaklaşan yenilemeler
 */
subscriptionRouter.get('/upcoming-renewals', (req, res) => res.send({ title: 'GET upcoming renewals' }));

export default subscriptionRouter;