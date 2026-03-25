import { createUploadthing, type FileRouter } from 'uploadthing/next'

const f = createUploadthing()

export const ourFileRouter = {
  pitchDeckUploader: f({
    pdf: { maxFileSize: '16MB' },
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': { maxFileSize: '16MB' },
  }).onUploadComplete(async ({ file }) => {
    console.log('Upload complete:', file.url)
  }),
} satisfies FileRouter

export type OurFileRouter = typeof ourFileRouter
