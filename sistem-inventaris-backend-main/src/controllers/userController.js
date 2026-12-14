// src/controllers/userController.js

import prisma from '../config/prisma.js';
import { registerUserValidation } from '../utils/validation.js';
import { hashPassword } from '../utils/hash.js';

const register = async (req, res) => {
  try {
    // 1. Validasi input dari body request
    const { error, value } = registerUserValidation.validate(req.body);
    if (error) {
      return res.status(400).json({
        status: 'fail',
        message: error.details[0].message,
      });
    }

    const { name, email, password } = value;

    // 2. Cek apakah email sudah terdaftar
    const existingUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (existingUser) {
      return res.status(409).json({ // 409 Conflict
        status: 'fail',
        message: 'Email sudah terdaftar.',
      });
    }

    // 3. Hash password sebelum disimpan
    const hashedPassword = await hashPassword(password);

    // 4. Buat user baru di database
    const newUser = await prisma.user.create({
      data: {
        name: name,
        email: email,
        password: hashedPassword,
        // Role akan otomatis diisi 'USER' sesuai default di skema
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      } // Hanya mengembalikan data yang aman
    });

    // 5. Kirim respons sukses
    return res.status(201).json({ // 201 Created
      status: 'success',
      message: 'Registrasi berhasil.',
      data: newUser,
    });

  } catch (error) {
    console.error('Error saat registrasi:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server.',
    });
  }
};

export {
  register,
};