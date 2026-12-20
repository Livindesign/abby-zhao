export interface ProcessedImage {
  dataUrl: string
  fileName: string
  width: number
  height: number
  sizeKb: number
  aspect: 'portrait' | 'landscape'
}

/**
 * 面向摄影画廊与设计案例的高画质客户端图片优化：保留高锐度并控制体积。
 */
export async function processUploadedImage(
  file: File,
  maxEdge = 2000,
  quality = 0.88
): Promise<ProcessedImage> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('读取图片失败'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('图片格式无法解析'))
      img.onload = () => {
        const longest = Math.max(img.width, img.height)
        const scale = longest > maxEdge ? maxEdge / longest : 1
        const targetW = Math.round(img.width * scale)
        const targetH = Math.round(img.height * scale)

        const canvas = document.createElement('canvas')
        canvas.width = targetW
        canvas.height = targetH
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('浏览器 Canvas 上下文不可用'))
          return
        }
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, targetW, targetH)
        ctx.drawImage(img, 0, 0, targetW, targetH)

        const dataUrl = canvas.toDataURL('image/jpeg', quality)
        const baseName =
          file.name
            .replace(/\.[^.]+$/, '')
            .replace(/[^a-zA-Z0-9_-]/g, '-')
            .toLowerCase()
            .slice(0, 32) || 'frame'
        const fileName = `${baseName}-${Date.now().toString(36)}.jpg`
        const sizeKb = Math.round((dataUrl.length * 3) / 4 / 1024)

        resolve({
          dataUrl,
          fileName,
          width: targetW,
          height: targetH,
          sizeKb,
          aspect: targetH > targetW ? 'portrait' : 'landscape',
        })
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}
