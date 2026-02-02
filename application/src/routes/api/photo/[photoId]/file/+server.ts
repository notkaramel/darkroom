import { connectDB } from '$lib/database';
import { Photo } from '$lib/models/Photo';
import { error } from '@sveltejs/kit';

export const GET = async ({ params }) => {
	await connectDB();

	const { photoId } = params;
	if (!photoId) throw error(400, 'Photo ID is required');

	const photo = await Photo.findOne({ photoId }).select('file');
	if (!photo?.file) throw error(404, 'Photo not found');

	return new Response(photo.file, {
		headers: {
			'Content-Type': 'image/jpeg',
			'Cache-Control': 'public,max-age=3600'
		}
	});
};
