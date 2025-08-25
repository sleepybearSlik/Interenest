"use client"

import { forwardRef, useImperativeHandle, useRef, useState } from "react";

const Upload = forwardRef(({ children, className }, ref) => {
    const [progress, setProgress] = useState(0);
    const [uploading, setUploading] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const fileInputRef = useRef(null);

    const authenticator = async () => {
        try {
            const response = await fetch("/apis/imagekit-auth");
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Request failed with status ${response.status}: ${errorText}`);
            }
            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Authentication error:", error);
            throw new Error("Authentication request failed");
        }
    };

    useImperativeHandle(ref, () => ({
        async upload() {
            if (!selectedFile) {
                return null;
            }

            setUploading(true);
            setProgress(0);

            try {
                const authParams = await authenticator();
                
                const formData = new FormData();
                formData.append('file', selectedFile);
                formData.append('fileName', selectedFile.name);
                formData.append('signature', authParams.signature);
                formData.append('expire', authParams.expire);
                formData.append('token', authParams.token);
                formData.append('publicKey', authParams.publicKey);

                const uploadResponse = await fetch(`https://upload.imagekit.io/api/v1/files/upload`, {
                    method: 'POST',
                    body: formData,
                });

                if (!uploadResponse.ok) {
                    throw new Error('Upload failed');
                }

                const result = await uploadResponse.json();
                console.log("Upload successful:", result);
                setProgress(100);
                return result;
                
            } catch (error) {
                console.error("Upload error:", error);
                alert("Upload failed. Please try again.");
                return null;
            } finally {
                setUploading(false);
            }
        }
    }));

    const handleFileSelect = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    return (
        <>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                className="hidden"
                accept="image/*"
            />
            
            <div
                className={`cursor-pointer ${className}`}
                onClick={() => fileInputRef.current?.click()}
                style={previewUrl ? {
                    backgroundImage: `url(${previewUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                } : {}}
            >
                {!previewUrl && children}
            </div>

        </>
    );
});

export default Upload;