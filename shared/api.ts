// export const PREFIX = 'https://pgpat.ru/api/v1';
export const PREFIX = '${process.env.EXPO_PUBLIC_DOMAIN}/api-v2';

export const FILE_API = {
	uploadImage: `${PREFIX}/files/upload-image?folder=demo`,
};
