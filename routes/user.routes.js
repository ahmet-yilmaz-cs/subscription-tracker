import { Router } from 'express';

import authorize from '../middlewares/auth.middleware.js'
import { getUser, getUsers } from '../controllers/user.controller.js'

const userRouter = Router();

/**
 * @swagger
 * /api/v1/users:
 *   get:
 *     summary: Tüm kullanıcıları listele
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Kullanıcı listesi
 */
userRouter.get('/', getUsers);

/**
 * @swagger
 * /api/v1/users/{id}:
 *   get:
 *     summary: Kullanıcı detayını getir
 *     tags: [Users]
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
 *         description: Kullanıcı detayı
 *       401:
 *         description: Yetkilendirme gerekli
 *       404:
 *         description: Kullanıcı bulunamadı
 */
userRouter.get('/:id', authorize, getUser);

/**
 * @swagger
 * /api/v1/users:
 *   post:
 *     summary: Yeni kullanıcı oluştur
 *     tags: [Users]
 *     responses:
 *       201:
 *         description: Kullanıcı oluşturuldu
 */
userRouter.post('/', (req, res) => res.send({ title: 'CREATE new user' }));

/**
 * @swagger
 * /api/v1/users/{id}:
 *   put:
 *     summary: Kullanıcıyı güncelle
 *     tags: [Users]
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
 *         description: Kullanıcı güncellendi
 */
userRouter.put('/:id', (req, res) => res.send({ title: 'UPDATE user' }));

/**
 * @swagger
 * /api/v1/users/{id}:
 *   delete:
 *     summary: Kullanıcıyı sil
 *     tags: [Users]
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
 *         description: Kullanıcı silindi
 */
userRouter.delete('/:id', (req, res) => res.send({ title: 'DELETE user' }));

export default userRouter;