import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs'; // Menggunakan import default

const prisma = new PrismaClient();

async function main() {
    console.log('Memulai seeding Admin Awal...');

    const defaultPassword = 'password';
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    const existingAdmin = await prisma.user.findUnique({
        where: { email: 'admin@gmail.com' },
    });

    if (!existingAdmin) {
        const adminUser = await prisma.user.create({
            data: {
                email: 'admin@gmail.com',
                password: hashedPassword,
                name: 'Admin',
                role: 'Admin', 
                phoneNumber: '081214239870',
                division: 'Management System',
            },
        });
        console.log(`Akun Admin berhasil dibuat: ${adminUser.email}`);
    } else {
        console.log(`Akun Admin admin@rambu.com sudah ada.`);
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });