import { connectDB } from '$lib/database';
import { User } from '$lib/models/User';
import { json, type RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async ({ params }) => {
	try {
		await connectDB();

		const { userId } = params;
		if (!userId) {
			return json({ error: 'User ID is required' }, { status: 400 });
		}

		const user = await User.findOne({ username: userId }).lean();

		if (!user) {
			return json({ error: 'User not found' }, { status: 404 });
		}

		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		const { password, __v, ...safeUser } = user;

		return json({ user: safeUser }, { status: 200 });
	} catch (error) {
		console.error('GET user error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};

export const PUT: RequestHandler = async ({ params, request }) => {
	try {
		await connectDB();

		const { userId } = params;
		if (!userId) {
			return json({ error: 'User ID is required' }, { status: 400 });
		}

		const updates = await request.json();

		delete updates.password;
		delete updates._id;
		delete updates.__v;

		const user = await User.findOneAndUpdate(
			{ username: userId },
			{ $set: updates },
			{ new: true }
		).lean();

		if (!user) {
			return json({ error: 'User not found' }, { status: 404 });
		}

		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		const { password, __v, ...safeUser } = user;

		return json({ user: safeUser }, { status: 200 });
	} catch (error) {
		console.error('PUT user error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};
