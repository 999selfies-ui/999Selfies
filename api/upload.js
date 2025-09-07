// 999SELFIES - Upload API Endpoint
const formidable = require('formidable');
const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Helper function to parse form data
function parseForm(req) {
    return new Promise((resolve, reject) => {
        const form = formidable({
            maxFileSize: 10 * 1024 * 1024, // 10MB limit
            filter: function ({name, originalFilename, mimetype}) {
                // Only allow image files
                return mimetype && mimetype.includes('image');
            }
        });

        form.parse(req, (err, fields, files) => {
            if (err) {
                reject(err);
            } else {
                resolve({ fields, files });
            }
        });
    });
}

// Helper function to upload to Cloudinary
function uploadToCloudinary(filePath) {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload(
            filePath,
            {
                folder: '999selfies',
                resource_type: 'auto',
                transformation: [
                    { width: 800, height: 800, crop: 'fill', gravity: 'face' },
                    { quality: 'auto', fetch_format: 'auto' }
                ]
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        );
    });
}

// Main handler function
export default async function handler(req, res) {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ 
            error: 'Method not allowed. Only POST requests are accepted.' 
        });
    }

    try {
        // Check if Cloudinary is configured
        if (!process.env.CLOUDINARY_CLOUD_NAME || 
            !process.env.CLOUDINARY_API_KEY || 
            !process.env.CLOUDINARY_API_SECRET) {
            console.error('Cloudinary configuration missing');
            return res.status(500).json({ 
                error: 'Server configuration error. Please contact support.' 
            });
        }

        // Parse the form data
        const { fields, files } = await parseForm(req);

        // Check if selfie file was uploaded
        if (!files.selfie || !files.selfie[0]) {
            return res.status(400).json({ 
                error: 'No selfie file provided. Please select an image to upload.' 
            });
        }

        const selfieFile = files.selfie[0];

        // Validate file type
        if (!selfieFile.mimetype.startsWith('image/')) {
            return res.status(400).json({ 
                error: 'Invalid file type. Please upload an image file (JPG, PNG, GIF, etc.).' 
            });
        }

        // Validate file size (additional check)
        if (selfieFile.size > 10 * 1024 * 1024) {
            return res.status(400).json({ 
                error: 'File too large. Please upload an image smaller than 10MB.' 
            });
        }

        console.log(`Uploading selfie: ${selfieFile.originalFilename} (${selfieFile.size} bytes)`);

        // Upload to Cloudinary
        const cloudinaryResult = await uploadToCloudinary(selfieFile.filepath);

        console.log(`Selfie uploaded successfully: ${cloudinaryResult.secure_url}`);

        // Return success response
        return res.status(200).json({
            success: true,
            message: 'Selfie uploaded successfully!',
            imageUrl: cloudinaryResult.secure_url,
            publicId: cloudinaryResult.public_id,
            width: cloudinaryResult.width,
            height: cloudinaryResult.height,
            format: cloudinaryResult.format,
            bytes: cloudinaryResult.bytes
        });

    } catch (error) {
        console.error('Upload error:', error);

        // Handle specific error types
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ 
                error: 'File too large. Please upload an image smaller than 10MB.' 
            });
        }

        if (error.http_code === 400) {
            return res.status(400).json({ 
                error: 'Invalid image file. Please try a different image.' 
            });
        }

        if (error.http_code === 401) {
            console.error('Cloudinary authentication error');
            return res.status(500).json({ 
                error: 'Server configuration error. Please contact support.' 
            });
        }

        // Generic error response
        return res.status(500).json({ 
            error: 'Upload failed. Please try again later.' 
        });
    }
}

// Configure API route
export const config = {
    api: {
        bodyParser: false, // Disable body parsing, we'll use formidable
    },
};
