import { connectDB } from '$lib/database';
import { User } from '$lib/models/User';
import { json, type RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async () => {
	try {
		await connectDB();

		const users = await User.find({}).lean();

		const safeUsers = users.map((user) => {
			// eslint-disable-next-line @typescript-eslint/no-unused-vars
			const { password, __v, ...safeUser } = user;
			return safeUser;
		});

		return json({ users: safeUsers }, { status: 200 });
	} catch (error) {
		console.error('GET all users error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};
