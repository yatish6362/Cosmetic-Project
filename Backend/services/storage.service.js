const { ImageKit }=require('@imagekit/nodejs')


const imagekit=new ImageKit({
    privateKey:process.env.PRIVATE_KEY_IMAGEKIT
})

const uploadImages = async (files) => {
    const imageUrls = await Promise.all(
        files.map(async (file) => {
            const result = await imagekit.files.upload({
                file: file.buffer.toString("base64"),
                fileName: `${Date.now()}-${file.originalname}`
            });

            return result.url;
        })
    );

    return imageUrls;
};

const uploadImage=async(file)=>{
    const result = await imagekit.files.upload({
                file: file.buffer.toString("base64"),
                fileName: `${Date.now()}-${file.originalname}`
            });
             return result.url;
}

module.exports = {uploadImages,uploadImage};

