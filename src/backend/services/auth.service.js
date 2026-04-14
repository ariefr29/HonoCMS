import { db } from '../db';
import { users, sessions } from '../db/schema';
import { nanoid } from 'nanoid';
import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
export class AuthService {
    static async login(email, password) {
        const user = await db.query.users.findFirst({
            where: eq(users.email, email)
        });
        if (!user)
            return null;
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid)
            return null;
        const token = nanoid(32);
        const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7); // 7 days
        await db.insert(sessions).values({
            id: nanoid(),
            userId: user.id,
            token,
            expiresAt: expiresAt,
            createdAt: new Date(),
        });
        return token;
    }
    static async logout(token) {
        await db.delete(sessions).where(eq(sessions.token, token));
    }
    static async validateSession(token) {
        const sessionDoc = await db.query.sessions.findFirst({
            where: eq(sessions.token, token),
            with: {
            // Unfortunately standard sqlite Drizzle doesn't support 'with' simply if not properly linked, 
            // fallback to standard join
            }
        });
        if (!sessionDoc)
            return null;
        if (sessionDoc.expiresAt < new Date()) {
            await db.delete(sessions).where(eq(sessions.id, sessionDoc.id));
            return null;
        }
        const user = await db.query.users.findFirst({
            where: eq(users.id, sessionDoc.userId)
        });
        return user || null;
    }
}
