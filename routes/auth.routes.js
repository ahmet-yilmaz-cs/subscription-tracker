import { Router } from 'express';

import { signUp, signIn, signOut } from '../controllers/auth.controller.js';

const authRouter = Router();

/**
 * @swagger
 * /api/v1/auth/sign-up:
 *   post:
 *     summary: Yeni kullanıcı kaydı
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: Ahmet Yılmaz
 *               email:
 *                 type: string
 *                 example: ahmet@test.com
 *               password:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       201:
 *         description: Kullanıcı başarıyla oluşturuldu
 *       400:
 *         description: Geçersiz veri
 */
authRouter.post('/sign-up', signUp);

/**
 * @swagger
 * /api/v1/auth/sign-in:
 *   post:
 *     summary: Kullanıcı girişi
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: ahmet@test.com
 *               password:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Giriş başarılı, JWT token döner
 *       401:
 *         description: Geçersiz kimlik bilgileri
 */
authRouter.post('/sign-in', signIn);

/**
 * @swagger
 * /api/v1/auth/sign-out:
 *   post:
 *     summary: Kullanıcı çıkışı
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Çıkış başarılı
 */
authRouter.post('/sign-out', signOut);

export default authRouter;