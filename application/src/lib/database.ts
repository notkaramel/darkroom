import mongoose from 'mongoose';
import { env } from '$env/dynamic/private';

function getUri(): string {
	if (env.MONGODB_URI) {
		return env.MONGODB_URI;
	}
	// Fallback: construct from individual vars (for optional auth)
	const host = env.MONGODB_HOST ?? 'localhost';
	const port = env.MONGODB_PORT ?? '27017';
	const database = env.MONGODB_DATABASE ?? 'darkroom';
	const user = env.MONGO_USERNAME;
	const pass = env.MONGO_PASSWORD;
	if (user && pass) {
		const encodedUser = encodeURIComponent(user);
		const encodedPass = encodeURIComponent(pass);
		return `mongodb://${encodedUser}:${encodedPass}@${host}:${port}/${database}`;
	}
	return `mongodb://${host}:${port}/${database}`;
}

interface MongooseCache {
	conn: typeof mongoose | null;
	promise: Promise<typeof mongoose> | null;
}

let cached = (globalThis as { _mongoose?: MongooseCache })._mongoose;
if (!cached) {
	cached = (globalThis as { _mongoose: MongooseCache })._mongoose = { conn: null, promise: null };
}

export async function connectDB() {
	if (cached.conn) return cached.conn;

	if (!cached.promise) {
		const uri = getUri();
		console.log('MONGO URI (masked) =', uri.replace(/:\/\/[^@]*@/, '://***:***@'));
		cached.promise = mongoose.connect(uri).then((m) => m);
	}

	cached.conn = await cached.promise;
	return cached.conn;
}
