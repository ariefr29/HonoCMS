import { nanoid } from 'nanoid';
import { db } from '../db';
import { users } from '../db/schema';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
dotenv.config();
async function seed() {
    console.log('🌱 Starting database seed...');
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const password = process.env.ADMIN_PASSWORD || 'admin123';
    const name = process.env.ADMIN_NAME || 'Super Admin';
    const existingUser = await db.query.users.findFirst({
        where: (users, { eq }) => eq(users.email, email)
    });
    if (existingUser) {
        console.log(`⚠️ Admin user ${email} already exists. Skipping.`);
        return;
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const now = new Date();
    await db.insert(users).values({
        id: nanoid(),
        email,
        name,
        password: hashedPassword,
        role: 'admin',
        createdAt: now,
        updatedAt: now,
    });
    console.log(`✅ Admin user created successfully: ${email}`);
    console.log('🌱 Database seed complete.');
}
seed()
    .catch((e) => {
    console.error('❌ Failed to seed database');
    console.error(e);
    process.exit(1);
})
    .finally(() => {
    process.exit(0);
});
